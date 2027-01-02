// SilentMesh homepage, overhaul of 2026-10-03. Six sections around one strong
// hero: the console, framed large, with the corridor mark as a still, faint
// watermark behind the page. Detail lives on /pilot/ and /security/; the
// engineering log has its own index at /blog/. Brand system unchanged (corridor
// mark, Instrument Serif / Sans, IBM Plex Mono, one green signal, no shadows,
// no gradients, no motion beyond opacity). Every number must match CLAIMS.md in
// the company repo, and every "never" must be true of the code on main.

import Scene from "./Scene.jsx";

const MARK_FULL = "M40 6H74V74H6V6H63M63 17H17V63H63V28M52 28V52H28V17";
const MARK_OUTER = "M40 6H74V74H6V6";

function Mark({ size = 30, label = "SilentMesh" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none"
         stroke="var(--sm-signal)" strokeWidth="2" strokeLinecap="square"
         role={label ? "img" : undefined} aria-label={label || undefined}
         aria-hidden={label ? undefined : "true"}>
      <path d={MARK_FULL} opacity="0.55" />
      <path d={MARK_OUTER} opacity="0.9" />
      <rect x="36" y="36" width="8" height="8" fill="var(--sm-signal)" stroke="none" />
    </svg>
  );
}

function SectionHeader({ index, label }) {
  return (
    <div className="section-header">
      <span className="idx">{index}</span>
      <span className="lbl">{label}</span>
      <span className="rule" />
    </div>
  );
}

const STRENGTHS = [
  { n: "0", l: "plant packets dropped, 20,000 random packets per kernel, every run" },
  { n: "5", l: "Linux kernels, 6.6 to 7.2, in the fail-open suite on every change" },
  { n: "0", l: "crashes in 5,937 structured fuzz cases across seven decoys" },
  { n: "101.3 ms", l: "Modbus decoy median, against 100.9 ms on OpenPLC, a software PLC" },
];

const WHY = [
  ["threat", "Attacks on plants are rising", "Dragos counted 119 ransomware groups hitting 3,300 industrial organisations in 2025, up from 80 groups a year earlier."],
  ["AI", "The skill needed is falling", "In a 2026 case Dragos analysed, an attacker with no plant knowledge used AI to find a water utility's SCADA gateway. The plant side was not breached."],
  ["exposure", "Plants are reachable", "Claroty found that 40% of organisations it analysed have plant systems insecurely connected to the internet."],
  ["cost", "Downtime costs more than protection", "Unplanned downtime averages USD 1.7 million an hour (Fluke, 2025). A tool that cannot stop the plant is the only kind a plant can afford to run."],
  ["people", "Few plants have a security team", "Only 43% of US manufacturers employ a cybersecurity leader, 35% of small and mid-size ones (MxD, 2024). A decoy alert needs no learning period and no judgement call."],
  ["clock", "Reporting rules set a date", "From EU NIS2 to India's CEA rules for power plants from 1 April 2027, operators now have hours, not weeks, to report an incident."],
  ["agents", "Intruders include AI agents", "A planted trap catches a tricked AI agent the same way it catches a person. Lure caught 24 of 25 such runs in our November 2026 test record."],
  ["kernel", "Safe deception is now cheap", "A small eBPF program in the Linux kernel lets one low-cost box answer as many controllers, at 17 to 45 ns of program time per packet, without sitting in plant traffic."],
];

const HOW = [
  { k: "the kernel", h: "The kernel is the safety switch",
    p: "A small eBPF program hands decoy-bound connections to the decoys and passes everything else byte for byte. It lives only as long as our daemon's kernel link; a lease covers the frozen case. If our software dies, the kernel undoes it." },
  { k: "the decoys", h: "Decoys timed like the real thing",
    p: "Modbus, S7comm, IEC 60870-5-104, DNP3, OPC UA and a Windows file share. Most decoys answer instantly, which one timing probe exposes. Ours answer in a real controller's scan-cycle band." },
  { k: "the record", h: "Evidence a plant can act on",
    p: "Every contact is recorded with source, protocol and commands, grouped into incidents with the reasons behind each verdict, mapped to ATT&CK for ICS, and sent to the tools the plant already runs." },
];

const NEVER = [
  ["Blocks or drops", "Two outcomes only: pass, or hand to a decoy."],
  ["Sits inline", "One host, one IP, beside the network, not in it."],
  ["Outlives its daemon", "Exit, crash or freeze: the kernel lets go."],
  ["Starts a conversation", "Decoys only answer. Nothing connects out."],
  ["Arms without a kill switch", "No console, no arming."],
  ["Hands a decoy the host", "Decoys run unprivileged, with no capabilities."],
  ["Lets a model decide", "Fixed rules, with the reasons shown."],
  ["Sends data off site", "Every destination is off until configured."],
];

const BENCH = [
  { name: "silentmesh", val: "101.3", w: 100, us: true },
  { name: "real openplc", val: "100.9", w: 99.6, us: false },
  { name: "conpot honeypot", val: "4.7", w: 4.6, us: false },
  { name: "software ref.", val: "0.8", w: 0.8, us: false },
];

const FIGURES = [
  ["+0.15 µs", "median added cost of the hooks, idle (+0.78 µs under a storm)", "72-hour paired test on a cloud test machine, not a plant"],
  ["17 to 45 ns", "program time per packet", "BPF_PROG_TEST_RUN, five kernels"],
  ["5 s", "from a decoy write to a page", "detection-quality test on every kernel"],
  ["2 of 2", "pentest findings fixed in the engagement", "independent black-box test, July 2026"],
];

const RETRACTED = [
  ["0.52 ms interception, ±2 ns jitter, under 4.2 MB memory", "retracted 9 August 2026 after our own audit: could not be verified"],
  ["95.6 ms Modbus median", "superseded 3 October 2026: it was mostly a database write, and a safety change had quietly made the decoy answer in 24 ms"],
  ["55 ms decoy round trip", "superseded 4 September 2026 by a measurement beside OpenPLC, a software PLC"],
  ["kernel 5.15 or newer", "corrected: the floor is 6.6, where TCX exists"],
];

const POSTS = [
  { href: "/blog/faster-when-we-made-it-safer/", date: "3 October 2026", title: "Our decoy got faster when we made it safer",
    ex: "Our published PLC-like timing was mostly a database write. A security fix removed the write, and the decoy quietly started answering four times faster than the software PLC it imitates." },
  { href: "/blog/fuzzing-that-ran-nothing/", date: "3 October 2026", title: "Our Go fuzzing ran nothing, and every check was green",
    ex: "For three days the fuzz step passed in 0.6 seconds having fuzzed nothing. A failing command inside a shell for-list is not caught by set -e." },
];

const FAQ = [
  ["What is SilentMesh?",
   "SilentMesh is kernel-level deception for industrial networks. It places decoy controllers that answer Modbus/TCP, S7comm, IEC 60870-5-104, DNP3 and OPC UA, plus a decoy Windows file share, on the plant network. Nothing legitimate talks to them, so any contact is a real signal."],
  ["Can SilentMesh disrupt a plant?",
   "It is built not to. It never sits inline and never blocks or drops traffic: one host beside the network, and a kernel program that can only pass a packet or hand it to a decoy. If the software stops, the kernel lets go. In tests 20,000 random packets per kernel passed byte for byte on five Linux kernels."],
  ["Can an attacker tell a SilentMesh decoy from a real PLC?",
   "Timing is the cheapest test, so the decoys answer in a real controller's scan-cycle band: a Modbus median of 101.3 ms against 100.9 ms on OpenPLC, an open-source software PLC, while a common honeypot answers 21 times faster."],
  ["Does SilentMesh use AI to decide what is an attack?",
   "No. Verdicts come from fixed rules, and every incident shows the reasons behind it."],
  ["Does any plant data leave the site?",
   "Not unless you choose. Every alert destination is off until configured, and the decoys only answer: nothing connects out."],
  ["How can a plant try SilentMesh?",
   "With a pilot on one segment you choose: two weeks in monitor mode that changes nothing, then 30 days with the decoys on against pass criteria agreed in writing, then a report. You can unplug the host at any time."],
  ["What is the difference between SilentMesh and Lure?",
   "Lure is the free, open-source tool that plants fake credentials on the IT side of any network. SilentMesh is the full product, which places decoy controllers on the plant network itself."],
];

const LINKEDIN = "https://www.linkedin.com/in/mayur-agarwala-42603a21a/";

export default function App() {
  return (
    <>
      <div className="watermark" aria-hidden="true"><Mark size={760} label="" /></div>

      <header>
        <div className="wrap header-inner">
          <a className="lockup" href="/">
            <Mark size={26} />
            <span className="wordmark">Silentmesh</span>
          </a>
          <nav>
            <a href="#how">How it works</a>
            <a href="#evidence">Evidence</a>
            <a className="m" href="/how-it-works/">Film</a>
            <a href="/lure/">Lure</a>
            <a className="m" href="/blog/">Blog</a>
            <a className="m" href="/security/">Security</a>
            <a className="m nav-cta" href="/pilot/">Pilot</a>
          </nav>
        </div>
      </header>

      <main>
        {/* Lure launch hero: temporary, remove after the launch weeks */}
        <section className="lure-hero" aria-labelledby="lure-h">
          <div className="wrap lure-grid">
            <div>
              <span className="lure-kicker">Free · open source · now 0.1.0b6</span>
              <h1 id="lure-h" className="lure-title">SilentMesh <span>Lure</span></h1>
              <p className="lure-tag">Planted credentials that give the attacker away.</p>
              <p className="lure-lede">Fake passwords, saved Remote Desktop files and vendor VPN profiles, planted where intruders look. The moment anyone tries one, you get an alert naming the file and where you planted it. A quiet safety net for any network, from a home router to a data centre. Free, and your alerts go only to you.</p>
              <div className="hero-ctas">
                <a className="btn btn-primary" href="/lure/">See how Lure works</a>
                <a className="btn btn-outline" href="https://github.com/SilentMesh-Systems/Lure" target="_blank" rel="noopener noreferrer">On GitHub</a>
              </div>
              <ul className="lure-facts">
                <li><b>Alerts on use</b><span>not on open, so scans and backups never page you</span></li>
                <li><b>Runs locally</b><span>your dashboard, email, chat or syslog</span></li>
                <li><b>MIT or Apache-2.0</b><span>Python standard library only</span></li>
              </ul>
            </div>
            <div className="lure-art" aria-hidden="true"><img src="/lure/lure-mark-512.png" alt="" width="460" height="460" /></div>
          </div>
        </section>

        <section className="hero">
          <div className="wrap">
            <span className="kicker accent">kernel-level deception for converged IT/OT networks</span>
            <h1>They think they found your PLC.<br /><span className="h1-quiet">You know they are here.</span></h1>
            <p className="lede">
              Decoy controllers that nothing legitimate ever touches, so any
              contact is a real signal. Watch the same minute from both sides.
            </p>

            <Scene />
            <p className="scene-note">Illustration of tested behaviour with demo addresses. The page time and fail-open are measured on every code change; see <a className="inline" href="#evidence">evidence</a>.</p>

            <div className="hero-ctas">
              <a className="btn btn-primary" href="/pilot/">Run a pilot</a>
              <a className="btn btn-outline" href="#how">How it works</a>
              <a className="btn btn-outline" href="#film">Watch the film</a>
            </div>

            <div className="strengths">
              {STRENGTHS.map((x) => (
                <div className="strength" key={x.l}>
                  <div className="n">{x.n}</div>
                  <div className="l">{x.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="film">
          <div className="wrap">
            <SectionHeader index="00" label="the film" />
            <h2 className="section-title">The plant is the fortress. SilentMesh is the tripwire.</h2>
            <div className="film-frame">
              <video className="film-video" controls muted loop playsInline preload="metadata"
                     poster="/how-it-works/poster.jpg"
                     aria-label="Film: the plant is the fortress, SilentMesh is the tripwire inside it.">
                <source src="/how-it-works/silentmesh-film.mp4" type="video/mp4" />
              </video>
            </div>
            <p className="scene-note">150 second film with illustrative addresses. <a className="inline" href="/how-it-works/">Open the interactive version with technical x-ray</a>. For banks and payment operators, <a className="inline" href="/bfsi/">watch the bank film</a>.</p>
          </div>
        </section>

        <section id="why">
          <div className="wrap">
            <SectionHeader index="01" label="why now" />
            <h2 className="section-title">Plants are more connected, and easier to reach.</h2>
            <div className="never-grid">
              {WHY.map(([k, h, p]) => (
                <div className="never" key={h}>
                  <span className="never-k">{k}</span>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how">
          <div className="wrap">
            <SectionHeader index="02" label="how it works" />
            <h2 className="section-title">Three parts. Each one built to be checked.</h2>
            <figure className="console">
              <div className="console-bar">
                <span className="dots"><i /><i /><i /></span>
                <span>silentmesh console · incident queue</span>
                <span className="faint">demo data</span>
              </div>
              <img src="/img/console_01_incident_queue.webp" loading="lazy"
                   alt="SilentMesh console: incident queue with an incident selected, showing why it was flagged and its plant impact." />
            </figure>
            <div className="cards three">
              {HOW.map((c, i) => (
                <article className="card" key={c.k}>
                  <span className="card-k">{String(i + 1).padStart(2, "0")} · {c.k}</span>
                  <h3>{c.h}</h3>
                  <p>{c.p}</p>
                </article>
              ))}
            </div>
            <div className="shots">
              <figure>
                <img src="/img/console_02_incident_report.webp" loading="lazy"
                     alt="Incident report with timeline, decoy ports and ATT&CK for ICS techniques." />
                <figcaption>Incident report: what happened, in order, and what the record cannot tell you.</figcaption>
              </figure>
              <figure>
                <img src="/img/console_04_assurance.webp" loading="lazy"
                     alt="Assurance view: hooks attached, coverage, fail-open events and decoy failures." />
                <figcaption>Assurance: hook coverage, fail-open events and decoy failures, with their limits stated.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="never">
          <div className="wrap">
            <SectionHeader index="03" label="what it never does" />
            <h2 className="section-title">The list a plant manager reads first.</h2>
            <div className="never-grid">
              {NEVER.map(([h, p]) => (
                <div className="never" key={h}>
                  <span className="never-k">never</span>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="evidence">
          <div className="wrap">
            <SectionHeader index="04" label="evidence" />
            <h2 className="section-title">Measured against a software PLC.</h2>
            <div className="evidence">
              <div>
                <p className="body">
                  A timing probe is the cheapest way to unmask a fake. Identical
                  Modbus requests to four targets; median response in
                  milliseconds. Decoy measured 3 October 2026, the others
                  4 September 2026, same harness.
                </p>
                <div className="bench">
                  {BENCH.map((b) => (
                    <div className="bench-row" key={b.name}>
                      <span className={"bench-name" + (b.us ? " us" : "")}>{b.name}</span>
                      <div className="bench-track">
                        <div className={"bench-fill" + (b.us ? " us" : "")} style={{ width: b.w + "%" }} />
                      </div>
                      <span className={"bench-val" + (b.us ? " us" : "")}>{b.val}</span>
                    </div>
                  ))}
                </div>
                <p className="note">
                  The honeypot and a plain server answer 21 and 126 times faster.
                  Spread: 3.0 ms interquartile range against the software PLC's
                  1.8 ms, down from 32.3 ms. A side-by-side rerun is next.{" "}
                  <a className="inline" href="/blog/faster-when-we-made-it-safer/">What went wrong →</a>
                </p>
              </div>
              <div className="figures">
                {FIGURES.map(([n, l, s]) => (
                  <div className="figure" key={l}>
                    <div className="n">{n}</div>
                    <div className="l">{l}</div>
                    <div className="s">{s}</div>
                  </div>
                ))}
                <a className="more" href="/security/">Every guarantee and the test behind it →</a>
              </div>
            </div>
            <div className="demo-frame">
              <video className="demo-video" controls preload="metadata"
                     aria-label="SilentMesh demo: a scan reaching the decoy, and the timing probe.">
                <source src="/demo.mp4" type="video/mp4" />
                <a href="/demo.mp4">Download the demo</a>.
              </video>
            </div>
            <ul className="recog">
              <li><span>VulnCon</span> presented and reviewed with OT and vulnerability researchers</li>
              <li><span>E-Yuva, BIRAC</span> finalist</li>
              <li><span>ideaTown</span> finalist</li>
            </ul>
          </div>
        </section>

        <section id="challenge">
          <div className="wrap">
            <SectionHeader index="05" label="challenge it" />
            <div className="challenge">
              <div>
                <h2 className="section-title">Break it, and we will say so.</h2>
                <p className="body">
                  The product rests on three claims: an attacker cannot tell a
                  decoy from a real controller, cannot get past the kernel hook to
                  a real device, and cannot switch it off without authorisation.
                  One independent researcher tested it black-box in July 2026
                  and found two problems. We fixed both.
                </p>
                <p className="body">
                  Found a way? Write to <a className="inline" href="mailto:founder@silentmesh.me">founder@silentmesh.me</a>.
                  Confirmed findings are credited, fixed and written up on the
                  blog, including the embarrassing ones.
                </p>
              </div>
              <div className="retracted">
                <span className="kicker">numbers we have taken back</span>
                {RETRACTED.map(([n, why]) => (
                  <div className="retract" key={n}>
                    <s>{n}</s>
                    <span>{why}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="blog">
          <div className="wrap">
            <SectionHeader index="06" label="from the blog" />
            <div className="blog-head">
              <h2 className="section-title">What we got wrong, and what we changed.</h2>
              <a className="more" href="/blog/">All posts →</a>
            </div>
            <div className="cards two">
              {POSTS.map((p) => (
                <a className="card post" href={p.href} key={p.href}>
                  <span className="card-k">{p.date}</span>
                  <h3>{p.title}</h3>
                  <p>{p.ex}</p>
                  <span className="read">Read →</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="questions">
          <div className="wrap">
            <SectionHeader index="07" label="questions" />
            <h2 className="section-title">Straight answers.</h2>
            <div className="faq">
              {FAQ.map(([q, a]) => (
                <div className="faq-item" key={q}>
                  <h3>{q}</h3>
                  <p>{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pilot">
          <div className="wrap">
            <SectionHeader index="08" label="pilot" />
            <div className="pilot">
              <div>
                <h2 className="section-title">30 days on one segment you choose.</h2>
                <ol className="steps">
                  <li><span>01</span>Two weeks in MONITOR: it observes and changes nothing.</li>
                  <li><span>02</span>30 days with the decoys on, against pass criteria agreed in writing first.</li>
                  <li><span>03</span>A pilot report and a review. Unplug the host at any time.</li>
                </ol>
                <div className="hero-ctas">
                  <a className="btn btn-primary" href="/pilot/">What a pilot involves</a>
                  <a className="btn btn-outline" href="mailto:founder@silentmesh.me">founder@silentmesh.me</a>
                </div>
              </div>
              <div className="founder">
                <img src="/founder.jpg" alt="Mayur Agarwala, founder of SilentMesh" />
                <div>
                  <span className="kicker accent">founder</span>
                  <p className="founder-name">Mayur Agarwala</p>
                  <p className="body">
                    Builds the kernel program, the decoys and the test harness.
                    Questions about how any of it works reach the person who
                    wrote it.
                  </p>
                  <a className="inline mono" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn →</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="motto-beat">
          <Mark size={40} />
          <p className="motto">Deceive, <span className="accent">never disrupt.</span></p>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="foot-row">
            <a className="lockup" href="/">
              <Mark size={18} />
              <span className="wordmark foot-word">Silentmesh</span>
            </a>
            <nav className="foot-nav">
              <a href="/how-it-works/">Film</a>
              <a href="/bfsi/">Banks</a>
              <a href="/lure/">Lure</a>
              <a href="/pilot/">Pilot</a>
              <a href="/security/">Security</a>
              <a href="/blog/">Blog</a>
              <a href="https://www.linkedin.com/company/silentmesh-systems" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://github.com/SilentMesh-Systems" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://www.reddit.com/r/SilentMesh/" target="_blank" rel="noopener noreferrer">r/SilentMesh</a>
            </nav>
          </div>
          <div className="foot-bottom">
            <span className="terminal-line">SilentMesh Systems · Bengaluru, India · built for industrial networks worldwide</span>
            <span className="kicker faint">© 2027 SilentMesh Systems</span>
          </div>
        </div>
      </footer>
    </>
  );
}
