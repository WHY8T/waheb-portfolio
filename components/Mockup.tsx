import type { CSSProperties, ReactNode } from "react";
import type { Project, Category } from "@/content/projects";

export const CAT_COLOR: Record<Category, string> = { own: "#8B6CFF", biz: "#4F8CFF", event: "#FF7A4D" };

/* ---------- helpers ---------- */
function Qr({ n = 17 }: { n?: number }) {
  const cells: ReactNode[] = [];
  const finder = (x: number, y: number) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if (finder(x, y)) continue;
    if ((x * 31 + y * 17 + x * y * 7) % 5 < 2) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />);
  }
  const eye = (x: number, y: number) => (<g key={`e${x}${y}`}><rect x={x} y={y} width="7" height="7" /><rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" /><rect x={x + 2} y={y + 2} width="3" height="3" /></g>);
  return <svg className="qr" viewBox={`0 0 ${n} ${n}`} shapeRendering="crispEdges">{cells}{eye(0, 0)}{eye(n - 7, 0)}{eye(0, n - 7)}</svg>;
}
const Sb = () => <div className="sb"><span>9:41</span><i /></div>;

/* ---------- Nahda.Edu: study tools website ---------- */
function NahdaDesk() {
  return (
    <div className="nd">
      <aside><i /><i /><i /><i /><i /></aside>
      <div className="ndm">
        <div className="nc focus"><small>Pomodoro</small><b>25:00</b><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.9" className="r0" /><circle cx="18" cy="18" r="15.9" className="r1" pathLength={100} /></svg></div>
        <div className="nc quiz"><small>AI quiz · from your PDF</small><p>Question 3 / 10</p><span className="op">A</span><span className="op on">B</span><span className="op">C</span></div>
        <div className="nc xp"><small>Level 7</small><div className="xb"><i /></div><em>1,240 XP · 12-day streak</em></div>
        <div className="nc lb"><small>Leaderboard</small><div><u>1</u>A.K.<b>2,980</b></div><div className="me"><u>2</u>You<b>1,240</b></div><div><u>3</u>S.B.<b>1,105</b></div></div>
      </div>
    </div>
  );
}
const NahdaPhone = () => (
  <div className="np"><Sb /><small>Focus</small><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.9" className="r0" /><circle cx="18" cy="18" r="15.9" className="r1" pathLength={100} /></svg><b>25:00</b><span className="chip">12-day streak</span><div className="xb"><i /></div><em>Level 7</em></div>
);

/* ---------- Wora: Android book app ---------- */
const WoraLib = () => (
  <div className="wa"><Sb /><h5>Library</h5><small>Continue reading</small>
    <div className="wa-hero"><div className="bk bk1"><u>W</u></div><div className="wa-p"><b>Chapter 12</b><div className="pb"><i /></div><em>68% read</em></div></div>
    <small>Your shelf</small>
    <div className="shelf"><div className="bk bk2"><u>A</u></div><div className="bk bk3"><u>N</u></div><div className="bk bk4"><u>R</u></div><div className="bk bk5"><u>L</u></div></div>
    <nav className="tab"><i className="on" /><i /><i /><i /></nav></div>
);
const WoraRead = () => (
  <div className="wr"><Sb /><div className="wr-top"><i /><b>Chapter 12</b><i /></div>
    <div className="txt"><span className="drop">T</span><i style={{ width: "58%", marginLeft: "7cqw" }} /><i style={{ marginLeft: "7cqw" }} /><i /><i style={{ width: "88%" }} /><i /><i style={{ width: "40%" }} /><i className="gap" /><i /><i style={{ width: "92%" }} /><i /><i style={{ width: "70%" }} /></div>
    <div className="wr-bar"><span>Aa</span><div className="pb"><i /></div><span>68%</span></div></div>
);

/* ---------- Nexus: Python file organizer ---------- */
function NexusDesk() {
  const rows = [["IMG_2041.jpg", "#5b8cff"], ["report_final(2).pdf", "#ff7a4d"], ["setup.exe", "#9aa0aa"], ["clip_03.mp4", "#c15bff"], ["notes.txt", "#7be0c0"], ["archive.zip", "#ffc76b"]];
  const dirs = [["Images", 54, "#5b8cff"], ["Documents", 31, "#ff7a4d"], ["Videos", 12, "#c15bff"], ["Code", 9, "#7be0c0"], ["Archives", 22, "#ffc76b"]];
  return (
    <div className="nx">
      <aside><b>Nexus</b><small>Source folder</small><div className="inp">~/Downloads</div><small>Rules</small>
        <div className="tg on"><i />By file type</div><div className="tg on"><i />By date</div><div className="tg"><i />Remove duplicates</div><div className="go">Organize</div></aside>
      <div className="nxm">
        <header><h5>Organizing files</h5><span className="chip">128 files</span></header>
        <div className="pb big"><i /></div>
        <div className="cols">
          <div className="col"><small>Before</small>{rows.map(([n, c]) => <div className="fi" key={n}><i style={{ background: c }} />{n}</div>)}</div>
          <div className="arw">→</div>
          <div className="col"><small>After</small>{dirs.map(([n, k, c]) => <div className="fd" key={n as string}><i style={{ background: c as string }} />{n}<b>{k}</b></div>)}</div>
        </div>
        <pre className="log">{`[12:04:11] moved IMG_2041.jpg → Images/\n[12:04:11] moved report_final(2).pdf → Documents/\n[12:04:12] moved clip_03.mp4 → Videos/`}</pre>
      </div>
    </div>
  );
}

/* ---------- Houasnia: designer portfolio ---------- */
const HouasDesk = () => (
  <div className="hp"><nav><b>H.A.A</b><span>Work</span><span>About</span><span>Contact</span></nav>
    <h4>Houasnia<br />Ahmed <em>Adem</em></h4><small>Designer · Selected work 2026</small>
    <div className="tiles"><i className="t1"><u>01</u></i><i className="t2"><u>02</u></i><i className="t3"><u>03</u></i><i className="t4"><u>04</u></i></div></div>
);
const HouasPhone = () => (
  <div className="hpp"><Sb /><div className="hpn"><b>H.A.A</b><span /></div><h4>Houasnia<br />Ahmed <em>Adem</em></h4><div className="tiles"><i className="t1" /><i className="t2" /><i className="t3" /></div></div>
);

/* ---------- Casa Beauté: cosmetics shop ---------- */
const Bottles = () => (<div className="bot"><i className="serum"><u /></i><i className="jar" /><i className="tube" /><i className="pump" /></div>);
const CasaDesk = () => (
  <div className="cb"><nav><b>Casa Beauté</b><span>Skin</span><span>Lips</span><span>Eyes</span><em>Cart</em></nav>
    <div className="cb-h"><div><small>Cosmetics</small><h4>Casa<br /><em>Beauté</em></h4><span className="cta2">Shop now</span></div><Bottles /></div>
    <div className="cb-g"><i><Bottles /></i><i><Bottles /></i><i><Bottles /></i></div></div>
);
const CasaPhone = () => (
  <div className="cbp"><Sb /><div className="cbn"><b>Casa Beauté</b><span>2</span></div><div className="cbg"><i><Bottles /></i><i><Bottles /></i><i><Bottles /></i><i><Bottles /></i></div></div>
);

/* ---------- BS Sisters: salon, gallery + booking ---------- */
const SalonDesk = () => (
  <div className="sl"><div className="sl-g"><small>Our work</small><div><i className="g1" /><i className="g2" /><i className="g3" /><i className="g4" /><i className="g5" /><i className="g6" /></div></div>
    <div className="sl-b"><small>Reserve your visit</small><h5>March</h5>
      <div className="cal">{["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <u key={i}>{d}</u>)}{Array.from({ length: 28 }, (_, i) => <span key={i} className={i === 11 ? "on" : i % 7 === 6 ? "off" : ""}>{i + 1}</span>)}</div>
      <div className="slots"><span>10:00</span><span className="on">11:30</span><span>14:00</span><span>16:30</span></div><div className="go">Reserve</div></div></div>
);
const SalonPhone = () => (
  <div className="slp"><Sb /><h5>Book your visit</h5><div className="days"><span>Mon<b>9</b></span><span className="on">Tue<b>10</b></span><span>Wed<b>11</b></span><span>Thu<b>12</b></span></div><div className="slots"><span>10:00</span><span className="on">11:30</span><span>14:00</span><span>16:30</span></div><div className="go">Confirm</div></div>
);

/* ---------- Salon Emploi: event game with school map ---------- */
const MapSvg = () => (
  <svg className="map" viewBox="0 0 100 62">
    <g className="rooms"><rect x="3" y="3" width="30" height="20" rx="3" /><rect x="37" y="3" width="26" height="20" rx="3" /><rect x="67" y="3" width="30" height="20" rx="3" /><rect x="3" y="39" width="22" height="20" rx="3" /><rect x="29" y="39" width="34" height="20" rx="3" /><rect x="67" y="39" width="30" height="20" rx="3" /></g>
    <path className="trail" d="M18 23 V31 H50 V23 M50 31 H82 V39 M50 31 V39 M18 31 V39" />
    <g className="pins"><circle cx="18" cy="13" r="3.2" /><circle cx="50" cy="13" r="3.2" className="hot" /><circle cx="82" cy="13" r="3.2" /><circle cx="46" cy="49" r="3.2" /><circle cx="82" cy="49" r="3.2" className="star" /></g>
  </svg>
);
const EventDesk = () => (
  <div className="ev"><div className="ev-m"><small>School map · Floor 1</small><MapSvg /></div>
    <div className="ev-r"><small>Find the letters</small><div className="lt"><u>J</u><u>O</u><u>B</u><u className="q">?</u><u className="q">?</u><u className="q">?</u></div><div className="pb"><i /></div><em>3 / 6 letters found</em><div className="rw"><b>Reward</b><span>Unlocks at 6 / 6</span></div></div></div>
);
const EventPhone = () => (
  <div className="evp"><Sb /><small>Letter found</small><div className="big">B</div><MapSvg /><span className="chip">Next hint ›</span></div>
);

/* ---------- Job Fair CV Scanner: QR for companies ---------- */
const ScanDesk = () => {
  const cv = [["S.M.", "Software"], ["A.K.", "Data"], ["L.B.", "Design"], ["Y.H.", "Finance"]];
  return (
    <div className="sc"><aside><b>Company</b><small>Your QR code</small><div className="qrc"><Qr /></div><span className="chip">Download</span></aside>
      <div className="scm"><header><h5>Received CVs</h5><span className="chip">24</span></header>
        {cv.map(([n, f], i) => (<div className="cvr" key={n}><u>{n}</u><div><b>Candidate</b><em>{f}</em></div><span>{i + 1}m ago</span><i /></div>))}</div></div>
  );
};
const ScanPhone = () => (
  <div className="scp"><Sb /><small>Scan the company’s QR</small><div className="vf"><Qr n={13} /><i className="c1" /><i className="c2" /><i className="c3" /><i className="c4" /><span className="beam" /></div><div className="toast">CV sent to the company ✓</div></div>
);

/* ---------- generic fallback ---------- */
const GenDesk = ({ p }: { p: Project }) => (
  <div className="gd"><nav><i className="lg" />{p.stack.slice(0, 3).map((s) => <span key={s}>{s}</span>)}</nav><div className="gh"><b>{p.title}</b><span className="cta">Explore</span></div><div className="gc"><i /><i /><i /></div></div>
);
const GenPhone = ({ p }: { p: Project }) => (<div className="gp"><Sb /><i className="lg" /><b>{p.title}</b><span className="cta">Explore</span><div><i /><i /></div></div>);

type Layout = "duo" | "phones" | "wide";
const SCR: Record<string, { layout: Layout; desk?: () => ReactNode; phone?: () => ReactNode; phoneB?: () => ReactNode; theme?: string }> = {
  "nahda-edu": { layout: "duo", desk: NahdaDesk, phone: NahdaPhone },
  wora: { layout: "phones", phone: WoraLib, phoneB: WoraRead },
  "nexus-automation": { layout: "wide", desk: NexusDesk },
  "houasnia-ahmed-adem": { layout: "duo", desk: HouasDesk, phone: HouasPhone, theme: "light" },
  "casa-beaute": { layout: "duo", desk: CasaDesk, phone: CasaPhone, theme: "light" },
  "bs-sisters-salon": { layout: "duo", desk: SalonDesk, phone: SalonPhone },
  "salon-emploi": { layout: "duo", desk: EventDesk, phone: EventPhone },
  "eic-resumes": { layout: "duo", desk: ScanDesk, phone: ScanPhone },
};

const Phone = ({ cls = "", children }: { cls?: string; children: ReactNode }) => (
  <div className={`mk-pw ${cls}`}><div className="mk-p"><span className="mk-n" /><div className="mk-ps">{children}</div></div></div>
);

export default function Mockup({ p, big = false }: { p: Project; big?: boolean }) {
  const s = SCR[p.slug];
  const layout: Layout = s?.layout ?? "duo";
  const url = p.live ? p.live.replace("https://", "").replace("www.", "").replace(/\/$/, "") : "github.com/WHY8T";
  const shot = (src?: string, alt = "") => /* eslint-disable-next-line @next/next/no-img-element */ <img className="shot" src={src} alt={alt} loading="lazy" />;
  return (
    <div className={`mk ${layout} ${big ? "big" : ""} ${s?.theme ?? ""}`} style={{ ["--c" as string]: CAT_COLOR[p.cat] } as CSSProperties}>
      {layout !== "phones" && (
        <div className="mk-b">
          <div className="mk-bar"><i /><i /><i /><em>{url}</em></div>
          <div className="mk-s">{p.shots?.desktop ? shot(p.shots.desktop, `${p.title} on desktop`) : s?.desk ? s.desk() : <GenDesk p={p} />}</div>
        </div>
      )}
      {layout === "duo" && (
        <div className="mk-p"><span className="mk-n" /><div className="mk-ps">{p.shots?.mobile ? shot(p.shots.mobile, `${p.title} on mobile`) : s?.phone ? s.phone() : <GenPhone p={p} />}</div></div>
      )}
      {layout === "phones" && (<>
        <Phone cls="a">{p.shots?.mobile ? shot(p.shots.mobile, `${p.title} on mobile`) : s?.phone?.()}</Phone>
        <Phone cls="b">{s?.phoneB?.()}</Phone>
      </>)}
    </div>
  );
}
