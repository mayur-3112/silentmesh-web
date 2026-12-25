// Counts page views with no cookies, no storage and no visitor id.
// Sends the page, the referring site and utm tags. Off for Do Not Track,
// Global Privacy Control, automated browsers and local previews.
(function () {
  var n = navigator, l = location;
  if (!/(^|\.)silentmesh\.me$/.test(l.hostname)) return;
  if (n.webdriver || n.doNotTrack === '1' || n.globalPrivacyControl) return;
  try {
    var ref = document.referrer ? new URL(document.referrer).hostname : '';
    var own = /(^|\.)silentmesh\.me$/.test(ref);
    var props = {
      $current_url: l.origin + l.pathname,
      $host: l.hostname,
      $pathname: l.pathname,
      $referring_domain: own ? '' : ref || '$direct',
      $ip: '0.0.0.0',
      $geoip_disable: true,
      $process_person_profile: false,
      visit_start: !own
    };
    new URLSearchParams(l.search).forEach(function (v, k) {
      if (/^utm_(source|medium|campaign)$/.test(k)) props[k] = v.slice(0, 60);
    });
    fetch('https://us.i.posthog.com/i/v0/e/', {
      method: 'POST',
      keepalive: true,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      headers: { 'Content-Type': 'application/json' },
      // Project keys are public by design (write-only).
      body: JSON.stringify({
        api_key: 'phc_yQ334afjJkZ9qzmzx25gft57aiT8hyz4q6uecyqP9BX9',
        event: '$pageview',
        distinct_id: 'web-' + Math.random().toString(36).slice(2) + Date.now().toString(36),
        properties: props
      })
    }).catch(function () {});
  } catch (e) {}
})();
