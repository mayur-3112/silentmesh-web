// SilentMesh homepage, overhaul of January 2027 (staged on branch overhaul-2027).
// Direction approved by the founder: BRAND/website_overhaul_2027-01/v2. Forest
// base, one green signal for us, amber only for the attacker. Brand serif
// uppercase for headlines, IBM Plex Mono for data. Motion is opacity only and
// is skipped under prefers-reduced-motion.
//
// Every number must come from CLAIMS.md in the company repo or from a source
// already cited on the live page. The incident feed is the 26 Dec 2026 joint
// run (BENCHMARKS/Joint_Lure_SilentMesh_Run_2026-12-26.md), shown as a replay
// and labelled as a test range. All text is rendered as React text nodes.

import { useEffect, useRef, useState } from "react";

const MARK_FULL = "M40 6H74V74H6V6H63M63 17H17V63H63V28M52 28V52H28V17";
const MARK_OUTER = "M40 6H74V74H6V6";

function Mark({ size = 26, label = "SilentMesh" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none"
         stroke="currentColor" strokeWidth="3" strokeLinecap="square"
         role={label ? "img" : undefined} aria-label={label || undefined}
         aria-hidden={label ? undefined : "true"}>
      <path d={MARK_FULL} opacity="0.55" />
      <path d={MARK_OUTER} />
      <rect x="36" y="36" width="8" height="8" fill="var(--g)" stroke="none" />
    </svg>
  );
}

function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(m.matches);
    const on = (e) => setR(e.matches);
    m.addEventListener ? m.addEventListener("change", on) : m.addListener(on);
    return () => (m.removeEventListener ? m.removeEventListener("change", on) : m.removeListener(on));
  }, []);
  return r;
}

function Head({ n, label, id, children }) {
  return (
    <>
      <div className="sh"><span className="sh-n">{n}</span><span className="sh-l">{label}</span></div>
      <h2 className="h2" id={id}>{children}</h2>
    </>
  );
}

/* ---------- hero: a Chakravyuh, and one intruder's route to a contained centre ---------- */
const CX = 280, CY = 280, D = Math.PI / 180;
const Pt = (r, a) => [CX + r * Math.cos(a * D), CY + r * Math.sin(a * D)];
const f1 = (n) => n.toFixed(1);
const RINGS = [[250, -90], [200, 90], [150, -90], [100, 90]];
function heroGeometry() {
  const rings = RINGS.map(([r, o], i) => {
    const [x1, y1] = Pt(r, o + 9), [x2, y2] = Pt(r, o + 351);
    const walls = [];
    if (i < 3) for (let k = 0; k < 3; k++) {
      const a = o + 70 + k * 85 + i * 20, [a1, b1] = Pt(r, a), [a2, b2] = Pt(r - 50, a);
      walls.push([a1, b1, a2, b2]);
    }
    return { d: `M${f1(x1)} ${f1(y1)} A${r} ${r} 0 1 1 ${f1(x2)} ${f1(y2)}`, op: 0.62 - 0.1 * i, walls };
  });
  const ticks = [];
  for (let d = 0; d < 360; d += 6) { const l = d % 30 ? 8 : 16, [a, b] = Pt(272, d), [c, e] = Pt(272 + l, d); ticks.push([a, b, c, e]); }
  const pts = [Pt(300, -90), Pt(225, -90)];
  const arc = (r, a, b) => { for (let i = 0; i <= 30; i++) pts.push(Pt(r, a + (b - a) * i / 30)); };
  arc(225, -90, 90); pts.push(Pt(175, 90)); arc(175, 90, 270); pts.push(Pt(125, -90)); arc(125, -90, 90); pts.push(Pt(60, 90), Pt(0, 90));
  return { rings, ticks, route: pts.map((p) => p.map(f1).join(",")).join(" ") };
}
const HERO = heroGeometry();

function Chakravyuh() {
  return (
    <svg className="vyu" viewBox="0 0 560 560" role="img"
         aria-label="A drawn Chakravyuh: an intruder's route, in amber, winds through four rings to the centre, where a decoy holds it.">
      {HERO.ticks.map((t, i) => <line key={"t" + i} x1={f1(t[0])} y1={f1(t[1])} x2={f1(t[2])} y2={f1(t[3])} className="tick" />)}
      {HERO.rings.map((r, i) => (
        <g key={"r" + i}>
          <path d={r.d} fill="none" stroke="var(--w)" strokeOpacity={r.op} strokeWidth="1.5" />
          {r.walls.map((w, k) => <line key={k} x1={f1(w[0])} y1={f1(w[1])} x2={f1(w[2])} y2={f1(w[3])} className="wall" />)}
        </g>
      ))}
      <polyline points={HERO.route} className="route" />
      <text x="292" y="16" className="vlab a">INTRUDER</text>
      <circle cx={CX} cy={CY} r="7" fill="var(--g)" />
      <text x={CX} y={CY - 18} textAnchor="middle" className="vlab g">DECOY · CONTAINED</text>
    </svg>
  );
}

/* ---------- status strip ---------- */
const STRIP = [
  ["0", "plant packets dropped. 20,000 random packets per kernel, on five Linux kernels."],
  ["~9 s", "worst case before the kernel lets go if our software freezes."],
  ["5,937", "structured fuzz cases against the decoys. Zero crashes."],
  ["101.3 ms", "Modbus decoy median, against 100.9 ms on OpenPLC, a software PLC."],
];

/* ---------- incident feed: the 26 Dec 2026 joint run ---------- */
const SRC_IP = "10.79.0.66";
const FEED = [
  { t: "08:37:09", what: "passwords.csv read on an office machine", by: "neither", sev: "", note: "only use of a bait is seen" },
  { t: "08:37:13", what: "bait login tried on the historian", by: "Lure", sev: "HIGH" },
  { t: "08:37:18", what: "same login again, after the access-is-logged warning", by: "Lure", sev: "" },
  { t: "08:37:23", what: "six decoy ports scanned", by: "SilentMesh", sev: "" },
  { t: "08:37:28", what: "Siemens S7 identity read", by: "SilentMesh", sev: "" },
  { t: "08:37:33", what: "Modbus register written, accepted by the decoy", by: "SilentMesh", sev: "HIGH" },
];

function IncidentFeed() {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (reduced) { setN(FEED.length); return; }
    let raf = 0;
    const upd = () => {
      raf = 0;
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const prog = (window.innerHeight * 0.82 - r.top) / (r.height * 0.9);
      setN(Math.max(0, Math.min(FEED.length, Math.floor(prog * (FEED.length + 1)))));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    upd();
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, [reduced]);

  const joined = Math.max(0, n - 1);
  const done = n >= FEED.length;
  const verdict = done ? "One incident" : n >= 2 ? "Building" : "Watching";

  return (
    <div className="console" ref={ref}>
      <div className="c-bar">
        <span className="lab">SilentMesh · incident queue · plant A</span>
        <span className="lab">replay of a test range run · 26 Dec 2026</span>
      </div>
      <div className="c-grid">
        <div className="c-queue">
          <table className="feed">
            <caption className="vh">Events from one scripted intruder, in order. Rows appear as you scroll.</caption>
            <thead>
              <tr><th scope="col">UTC</th><th scope="col">Source</th><th scope="col">What happened</th><th scope="col">Seen by</th><th scope="col" className="r">Severity</th></tr>
            </thead>
            <tbody>
              {FEED.map((r, i) => (
                <tr key={r.t} className={i < n ? "on" : ""}>
                  <td className="m">{r.t}</td>
                  <td className="m a">{SRC_IP}</td>
                  <td>{r.what}{r.note && <span className="fnote">{r.note}</span>}</td>
                  <td className="m">{r.by}</td>
                  <td className={"r" + (r.sev ? "" : " none")}>{r.sev ? <span className="sev">{r.sev}</span> : <span className="dim">-</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="verdict" aria-live="polite">
            <div><span className="lab">Verdict</span><b className={done ? "g" : ""}>{verdict}</b></div>
            <div><span className="lab">Steps joined</span><b>{joined} of 5</b></div>
            <div><span className="lab">Plant</span><b>Running</b></div>
          </div>
        </div>
        <aside className={"c-detail" + (done ? " on" : "")} aria-label="Incident detail">
          <div className="d-head">
            <span className="sev fill">CRITICAL</span>
            <span className="m">SM-5DA3F430 · demonstrated intent</span>
          </div>
          <dl>
            <dt>Why this was flagged</dt>
            <dd>One source used a Lure bait login, tried it again after the warning, then scanned, read a Siemens identity and wrote a Modbus register on decoys. Twenty seconds, in that order.</dd>
            <dt>Impact</dt>
            <dd>The write landed on a decoy. The simulated PLC answered 79 reads over the recording, none failed.</dd>
            <dt>Cannot tell you</dt>
            <dd>Who or why: the address may be a NAT, a VPN or a pivot host. Whether real devices were reached: the passive listener was off. Baits found but never tried are not seen.</dd>
            <dt>Handling</dt>
            <dd>Fixed rules, with the reasons shown. The report goes to the tools the plant already runs.</dd>
          </dl>
        </aside>
      </div>
    </div>
  );
}

/* ---------- why now: six drivers, from the live page ---------- */
const WHY = [
  ["i", "Ransomware", "119 groups hit 3,300 industrial organisations in 2025, up from 80 groups a year earlier.", "Dragos, 2026"],
  ["ii", "Reachable", "40% of organisations analysed have plant systems insecurely connected to the internet.", "Claroty"],
  ["iii", "AI", "An attacker with no plant knowledge used AI to find a water utility's SCADA gateway. The plant side was not breached.", "Dragos, 2026"],
  ["iv", "No team", "43% of US manufacturers employ a cybersecurity leader; 35% of small and mid-size ones.", "MxD, 2024"],
  ["v", "Downtime", "An hour of unplanned downtime averages USD 1.7 million.", "Fluke, 2025"],
  ["vi", "Deadlines", "From EU NIS2 to India's CEA rules for power plants from 1 April 2027, operators have hours, not weeks, to report.", "EU NIS2, CEA"],
];

/* ---------- what it never does ---------- */
const NEVER = [
  ["Blocks or drops plant traffic", "The kernel program has two outcomes: pass, or hand to a decoy. It has no drop path."],
  ["Sits in the control path", "One host with its own address, beside the network, never between an HMI and a PLC."],
  ["Starts a conversation", "Decoys only answer. Nothing opens a connection into the plant."],
  ["Outlives its daemon", "Exit or crash, and the kernel drops the program. Freeze, and a lease lapses."],
  ["Arms without a kill switch", "No console, no arming."],
  ["Hands a decoy the host", "Decoys run unprivileged, with no capabilities."],
  ["Lets a model decide", "Verdicts come from fixed rules, with the reasons shown."],
  ["Sends data off site", "Every destination is off until you configure it."],
];

/* ---------- evidence ---------- */
const BENCH = [
  { name: "silentmesh decoy", val: "101.3", w: 100, us: true },
  { name: "openplc, software plc", val: "100.9", w: 99.6 },
  { name: "conpot honeypot", val: "4.7", w: 4.6 },
  { name: "plain server", val: "0.8", w: 0.8 },
];
const FIGURES = [
  ["17 to 45 ns", "program time per packet", "BPF_PROG_TEST_RUN, five kernels"],
  ["5 s", "from a decoy write to a page", "detection test on every kernel, synthetic traffic"],
  ["2 of 2", "pentest findings fixed", "one independent researcher, black-box, July 2026"],
];
const RETRACTED = [
  ["0.52 ms interception, ±2 ns jitter, under 4.2 MB memory", "retracted 9 August 2026 after our own audit: could not be verified"],
  ["+0.5 µs added latency", "retired 5 October 2026: measured on a kernel hook we no longer use, never re-measured"],
  ["95.6 ms Modbus median", "superseded 3 October 2026: it was mostly a database write"],
  ["55 ms decoy round trip", "superseded 4 September 2026 by a measurement beside OpenPLC"],
  ["kernel 5.15 or newer", "corrected: the floor is 6.6, where TCX exists"],
];
const READOUTS = [
  { id: "A", lines: ["6ES7 214-1AG40-0XB0", "CPU 1214C DC/DC/DC", "FIRMWARE V4.4.1", "102/tcp  Siemens S7 PLC"], decoy: true },
  { id: "B", lines: ["6ES7 214-1AG40-0XB0", "CPU 1214C DC/DC/DC", "FIRMWARE V4.5.2", "102/tcp  Siemens S7 PLC"], decoy: false },
];

function DecoyOrReal() {
  const [pick, setPick] = useState(null);
  return (
    <div className="game">
      <div className="two" role="group" aria-label="Which readout is the decoy?">
        {READOUTS.map((r) => {
          const shown = pick !== null;
          return (
            <button type="button" key={r.id} className={"read" + (pick === r.id ? " picked" : "")}
                    aria-pressed={pick === r.id} onClick={() => setPick(r.id)}>
              <span className="rt">Readout {r.id}{shown && <span className={"rv" + (r.decoy ? " g" : "")}>{r.decoy ? "decoy" : "format of a real unit"}</span>}</span>
              {r.lines.map((l) => <span className="rl" key={l}>{l}</span>)}
            </button>
          );
        })}
      </div>
      <p className="ans" aria-live="polite">
        {pick === null
          ? "Illustrative readouts in the format the tools print. Pick one."
          : (pick === "A" ? "Right. " : "Not this time. ") +
            "A is the decoy. To the tools both read as a real S7-1200, which is the test. What still gives it away: nmap places the decoy host in the Linux family, and a real S7-1200 does not fingerprint as Linux. Tools are not people; PLC experts are the next test."}
      </p>
    </div>
  );
}

/* ---------- Lure, with working copy buttons ---------- */
const LURE_CMDS = ["pipx install --pip-args=--pre silentmesh-lure", "lure demo"];

function copyText(t) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t);
  return new Promise((res, rej) => {
    const ta = document.createElement("textarea");
    ta.value = t; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy") ? res() : rej(new Error("copy failed")); } catch (e) { rej(e); }
    document.body.removeChild(ta);
  });
}

function CopyLine({ cmd }) {
  const [state, setState] = useState("");
  const tm = useRef(0);
  useEffect(() => () => clearTimeout(tm.current), []);
  const go = () => {
    copyText(cmd).then(() => setState("Copied"), () => setState("Select and copy"));
    clearTimeout(tm.current); tm.current = setTimeout(() => setState(""), 1800);
  };
  return (
    <div className="cl">
      <code><span className="pr" aria-hidden="true">$ </span>{cmd}</code>
      <button type="button" className="cp" onClick={go} aria-label={"Copy: " + cmd}>{state || "Copy"}</button>
      <span className="vh" aria-live="polite">{state}</span>
    </div>
  );
}

/* ---------- blog ---------- */
const POSTS = [
  { href: "/blog/faster-when-we-made-it-safer/", date: "3 October 2026", title: "Our decoy got faster when we made it safer",
    ex: "Our published PLC-like timing was mostly a database write. A security fix removed the write, and the decoy quietly started answering four times faster than the software PLC it imitates." },
  { href: "/blog/fuzzing-that-ran-nothing/", date: "3 October 2026", title: "Our Go fuzzing ran nothing, and every check was green",
    ex: "For three days the fuzz step passed in 0.6 seconds having fuzzed nothing. A failing command inside a shell for-list is not caught by set -e." },
];

/* ---------- answers: the first seven match the FAQ markup in index.html word for word ---------- */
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
  ["What does it miss?",
   "An intruder who never touches a decoy or uses a bait. Deception sees contact, not intent. It sits beside network monitoring, not instead of it."],
  ["Which protocols?",
   "Modbus/TCP, Siemens S7, IEC 104, DNP3, OPC UA and SMB, plus read-only SNMP. IEC 61850 is not covered yet."],
  ["Has it run in a plant?",
   "Not yet. It has run on software test ranges and cloud test machines, not on PLC hardware or in a live plant. We are arranging our first plant pilots."],
];

const LINKEDIN = "https://www.linkedin.com/in/mayur-agarwala-42603a21a/";

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <div className="wrap top-in">
          <a className="lockup" href="/" aria-label="SilentMesh home">
            <Mark size={24} label="" />
            <span className="word">SilentMesh</span>
          </a>
          <nav aria-label="Main">
            <a className="hide-s" href="#how">How it works</a>
            <a className="hide-s" href="#evidence">Evidence</a>
            <a href="/plant/">Build your plant</a>
            <a className="hide-s" href="#lure">Lure</a>
            <a className="hide-s" href="#answers">Answers</a>
          </nav>
          <a className="btn" href="/pilot/">Run a pilot</a>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-h">
          <div className="wrap hero-in">
            <div className="hero-t">
              <p className="lab">Kernel-level deception · IT/OT networks</p>
              <h1 className="h1" id="hero-h">They think they<br />found your PLC.<br /><span className="g">It's ours.</span></h1>
              <p className="sub">Decoy controllers sit beside the real ones. No one has a reason to touch them, so a touch is a signal. We are never in the plant's traffic, so we have no way to stop it.</p>
              <div className="row">
                <a className="btn fill" href="/pilot/">Run a pilot</a>
                <a className="btn" href="/plant/">Build your plant</a>
                <a className="txt" href="#film">Watch the film</a>
              </div>
            </div>
            <Chakravyuh />
          </div>
        </section>

        <section className="strip" aria-label="From the test record">
          <div className="wrap">
            <p className="lab strip-k">From the test record: cloud test machines and Linux kernels in virtual machines, not a plant</p>
            <div className="strip-in">
              {STRIP.map(([n, l]) => (
                <div className="c" key={n}><div className="n">{n}</div><p>{l}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section id="how" aria-labelledby="how-h">
          <div className="wrap">
            <Head n="01" label="One intruder, as the console saw it" id="how-h">Office first.<br /><span className="g">Plant next.</span></Head>
            <p className="lede">Each line on its own could be a mistake. In order, from one address, they are hard to explain away. Scroll to replay the run.</p>
            <IncidentFeed />
            <p className="note">Software test range, simulated devices, scripted attack, 26 Dec 2026. One recorded run and one control run, not a detection rate. Real controllers are next.</p>
          </div>
        </section>

        <section id="why" className="tight" aria-labelledby="why-h">
          <div className="wrap">
            <Head n="02" label="Why plants need this now" id="why-h">Easier to reach.<br /><span className="g">Harder to watch.</span></Head>
            <div className="ledger">
              {WHY.map(([i, h, p, s]) => (
                <div className="lr" key={h}>
                  <span className="i">{i}</span><h3>{h}</h3><p>{p}</p><span className="s">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="never" className="paper" aria-labelledby="never-h">
          <div className="wrap">
            <Head n="03" label="What it never does" id="never-h">The list a plant<br />manager reads first.</Head>
            <ul className="never">
              {NEVER.map(([h, p]) => (
                <li className="nv" key={h}>
                  <span className="stamp" aria-hidden="true">NEVER</span>
                  <div><h3><span className="vh">Never: </span>{h}</h3><p>{p}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="evidence" aria-labelledby="ev-h">
          <div className="wrap">
            <Head n="04" label="Evidence" id="ev-h">Break it, and<br /><span className="g">we will say so.</span></Head>
            <p className="lede">In December we pointed the tools attackers use, from nmap to python-snap7, at every decoy we make. The first run caught real giveaways. We fixed them, and the second run found none. Here are two identity readouts as a scanner prints them. Which is the decoy?</p>
            <DecoyOrReal />

            <div className="ev">
              <div>
                <h3 className="h3">Measured against a software PLC</h3>
                <p className="body">A timing probe is the cheapest way to unmask a fake. Identical Modbus requests to four targets; median response in milliseconds. Decoy measured 3 October 2026, the others 4 September 2026, same harness.</p>
                <div className="bench" role="table" aria-label="Modbus median response, milliseconds">
                  {BENCH.map((b) => (
                    <div className={"bench-row" + (b.us ? " us" : "")} role="row" key={b.name}>
                      <span className="bn" role="rowheader">{b.name}</span>
                      <span className="bt" aria-hidden="true"><span className="bf" style={{ width: b.w + "%" }} /></span>
                      <span className="bv" role="cell">{b.val}</span>
                    </div>
                  ))}
                </div>
                <p className="note">The honeypot and a plain server answer 21 and 126 times faster. Tuned against OpenPLC, not PLC hardware. <a className="in" href="/blog/faster-when-we-made-it-safer/">What went wrong first</a></p>
              </div>
              <div className="figs">
                {FIGURES.map(([n, l, s]) => (
                  <div className="fig" key={l}><div className="n">{n}</div><div className="l">{l}</div><div className="s">{s}</div></div>
                ))}
                <a className="in" href="/security/">Every guarantee and the test behind it</a>
              </div>
            </div>

            <div className="retract-wrap">
              <div>
                <h3 className="h3">Numbers we have taken back</h3>
                <p className="body">Found a way past a decoy, the kernel hook or the kill switch? Write to <a className="in" href="mailto:founder@silentmesh.me">founder@silentmesh.me</a>. Confirmed findings are credited, fixed and written up, including the embarrassing ones.</p>
              </div>
              <ul className="retracted">
                {RETRACTED.map(([n, why]) => <li key={n}><s>{n}</s><span>{why}</span></li>)}
              </ul>
            </div>
            <ul className="recog">
              <li><span>VulnCon</span> presented and reviewed with OT and vulnerability researchers</li>
              <li><span>E-Yuva, BIRAC</span> finalist</li>
              <li><span>ideaTown</span> finalist</li>
            </ul>
          </div>
        </section>

        <section id="plant" className="band" aria-labelledby="plant-h">
          <div className="wrap plant-in">
            <div>
              <Head n="05" label="Build your plant" id="plant-h">Build your plant.<br /><span className="g">See how it gets attacked.</span></Head>
              <p className="lede">Seven questions about your plant. A public attack case replays on a drawing of it, with its source. Then a brief: what a decoy covers, what it would not catch, and fixes from public guidance.</p>
              <dl className="facts">
                <div><dt>7</dt><dd>questions: sector, floor, vendors, protocols, ways in</dd></div>
                <div><dt>39</dt><dd>public cases and advisories, each with its source</dd></div>
                <div><dt>0</dt><dd>answers stored or sent. It stays in your tab.</dd></div>
              </dl>
              <div className="row"><a className="btn fill" href="/plant/">Build your plant</a></div>
            </div>
            <a className="shot" href="/plant/" aria-label="Open the plant builder">
              <img src="/img/plant_replay.webp" width="1440" height="900" loading="lazy"
                   alt="The plant builder: a white scale model of a water plant with the attacker path of a public case in amber, and the replay log below." />
            </a>
          </div>
        </section>

        <section id="film" aria-labelledby="film-h">
          <div className="wrap">
            <Head n="06" label="The film" id="film-h">The plant is the fortress.<br /><span className="g">We are the tripwire.</span></Head>
            <div className="film">
              <video controls muted playsInline preload="metadata" poster="/how-it-works/poster.jpg"
                     aria-label="Film: the plant is the fortress, SilentMesh is the tripwire inside it.">
                <source src="/how-it-works/silentmesh-film.mp4" type="video/mp4" />
              </video>
            </div>
            <p className="note">150 second film with illustrative addresses. <a className="in" href="/how-it-works/">Open the interactive version</a>. For banks and payment operators, <a className="in" href="/bfsi/">watch the bank film</a>. A scan reaching a decoy, on screen: <a className="in" href="/demo.mp4">the demo</a>.</p>
          </div>
        </section>

        <section id="lure" className="tight" aria-labelledby="lure-h">
          <div className="wrap lure-in">
            <div>
              <Head n="07" label="Lure · free and open source" id="lure-h">Leave a key out.<br /><span className="g">See who takes it.</span></Head>
              <p className="lede">Planted passwords and keys for any network, and traps for hijacked AI agents. Opening a bait does nothing. Using one tells you, and only you. Now 0.1.0b6.</p>
              <div className="row">
                <a className="btn" href="/lure/">How Lure works</a>
                <a className="txt" href="https://github.com/SilentMesh-Systems/Lure" target="_blank" rel="noopener noreferrer">On GitHub</a>
              </div>
            </div>
            <div className="term">
              <div className="c-bar"><span className="lab">terminal</span><span className="lab">Python 3.9 or later</span></div>
              {LURE_CMDS.map((c) => <CopyLine cmd={c} key={c} />)}
              <p className="tnote">Linux, Windows or Raspberry Pi. MIT or Apache-2.0. Alerts go to your dashboard, email, chat, webhook or syslog.</p>
            </div>
          </div>
        </section>

        <section id="pilot" aria-labelledby="pilot-h">
          <div className="wrap">
            <Head n="08" label="Pilot" id="pilot-h">30 days on one<br /><span className="g">segment you choose.</span></Head>
            <ol className="tl" aria-label="Pilot timeline">
              <li style={{ "--x": "0%" }}><b>Day 0</b><span>One Linux host on one segment. Two weeks watch-only: it observes and changes nothing.</span></li>
              <li style={{ "--x": "32%" }} className="on"><b>Day 14</b><span>Decoys on for 30 days, against pass criteria agreed in writing first: no impact, never initiates, fails open.</span></li>
              <li style={{ "--x": "100%" }} className="end"><b>Day 44</b><span>A written result and a review. Unplug the host at any time.</span></li>
            </ol>
            <div className="pilot-b">
              <div className="row">
                <a className="btn fill" href="/pilot/">Run a pilot</a>
                <a className="txt" href="mailto:founder@silentmesh.me">founder@silentmesh.me</a>
              </div>
              <div className="founder">
                <img src="/founder.jpg" alt="Mayur Agarwala, founder of SilentMesh" width="72" height="72" loading="lazy" />
                <div>
                  <p className="fn">Mayur Agarwala, founder</p>
                  <p className="body">Builds the kernel program, the decoys and the test harness. Questions about how any of it works reach the person who wrote it. <a className="in" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a></p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="blog" className="tight" aria-labelledby="blog-h">
          <div className="wrap">
            <Head n="09" label="From the blog" id="blog-h">What we got wrong,<br />and what we changed.</Head>
            <div className="posts">
              {POSTS.map((p) => (
                <a className="post" href={p.href} key={p.href}>
                  <span className="lab">{p.date}</span>
                  <h3>{p.title}</h3>
                  <p>{p.ex}</p>
                </a>
              ))}
            </div>
            <p className="note"><a className="in" href="/blog/">All posts</a></p>
          </div>
        </section>

        <section id="answers" className="tight" aria-labelledby="ans-h">
          <div className="wrap">
            <Head n="10" label="Answers" id="ans-h">Straight answers.</Head>
            <div className="qa">
              {FAQ.map(([q, a]) => (
                <div className="q" key={q}><h3>{q}</h3><p>{a}</p></div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <p className="motto">Deceive, never disrupt.</p>
          <nav className="fnav" aria-label="Footer">
            <a href="/plant/">Build your plant</a>
            <a href="/pilot/">Pilot</a>
            <a href="/how-it-works/">Film</a>
            <a href="/bfsi/">Banks</a>
            <a href="/lure/">Lure</a>
            <a href="/security/">Security</a>
            <a href="/blog/">Blog</a>
            <a href="https://www.linkedin.com/company/silentmesh-systems" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://github.com/SilentMesh-Systems" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.reddit.com/r/SilentMesh/" target="_blank" rel="noopener noreferrer">r/SilentMesh</a>
          </nav>
          <p className="lab fb">SilentMesh Systems · Bengaluru, India · built for industrial networks worldwide · © 2027</p>
        </div>
      </footer>
    </>
  );
}
