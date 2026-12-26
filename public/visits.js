// Counts page views, and where the mouse rests and clicks on each page, with
// no cookies, no storage and no visitor id. The random id below lives only
// until the page closes. Never records typing or page content. Off for Do Not
// Track, Global Privacy Control, automated browsers and local previews.
(function () {
  var n = navigator, l = location, d = document;
  if (!/(^|\.)silentmesh\.me$/.test(l.hostname)) return;
  if (n.webdriver || n.doNotTrack === '1' || n.globalPrivacyControl) return;

  var id = 'web-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
  var url = l.origin + l.pathname;

  function send(event, extra) {
    var props = {
      $current_url: url,
      $host: l.hostname,
      $pathname: l.pathname,
      $ip: '0.0.0.0',
      $geoip_disable: true,
      $process_person_profile: false
    };
    for (var k in extra) props[k] = extra[k];
    fetch('https://us.i.posthog.com/i/v0/e/', {
      method: 'POST',
      keepalive: true,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      headers: { 'Content-Type': 'application/json' },
      // Project keys are public by design (write-only).
      body: JSON.stringify({
        api_key: 'phc_yQ334afjJkZ9qzmzx25gft57aiT8hyz4q6uecyqP9BX9',
        event: event,
        distinct_id: id,
        properties: props
      })
    }).catch(function () {});
  }

  try {
    var ref = d.referrer ? new URL(d.referrer).hostname : '';
    var own = /(^|\.)silentmesh\.me$/.test(ref);
    var view = { $referring_domain: own ? '' : ref || '$direct', visit_start: !own };
    new URLSearchParams(l.search).forEach(function (v, k) {
      if (/^utm_(source|medium|campaign)$/.test(k)) view[k] = v.slice(0, 60);
    });
    send('$pageview', view);
  } catch (e) {}

  // Heatmap: a point when the mouse rests for half a second, and one per click.
  var points = [], sent = 0, rest;

  function add(e, type) {
    if (sent + points.length >= 500) return;
    var fixed = false;
    for (var el = e.target; el && el.nodeType === 1 && el !== d.body; el = el.parentElement) {
      if (/fixed|sticky/.test(getComputedStyle(el).position)) { fixed = true; break; }
    }
    points.push({
      x: Math.round(e.clientX + (fixed ? 0 : scrollX)),
      y: Math.round(e.clientY + (fixed ? 0 : scrollY)),
      target_fixed: fixed,
      type: type
    });
  }

  function flush() {
    if (!points.length) return;
    var data = {};
    data[url] = points;
    sent += points.length;
    points = [];
    send('$$heatmap', {
      $heatmap_data: data,
      $session_id: id,
      $viewport_width: innerWidth,
      $viewport_height: innerHeight
    });
  }

  d.addEventListener('pointermove', function (e) {
    clearTimeout(rest);
    if (e.pointerType !== 'mouse') return;
    rest = setTimeout(function () { add(e, 'mousemove'); }, 500);
  }, { capture: true, passive: true });
  // Leaving the window is not a rest.
  d.addEventListener('mouseout', function (e) {
    if (!e.relatedTarget) clearTimeout(rest);
  });
  d.addEventListener('click', function (e) {
    // Keyboard-triggered clicks have no pointer position.
    if (e.detail) add(e, 'click');
  }, true);
  setInterval(flush, 5000);
  d.addEventListener('visibilitychange', function () {
    if (d.visibilityState === 'hidden') flush();
  });
  addEventListener('pagehide', flush);
})();
