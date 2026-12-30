import { useState } from "react";
import { tracks, WHATSAPP } from "../data/content";

export default function PartnerBrief({ type, id, title }) {
  const [org, setOrg] = useState("");
  const [picked, setPicked] = useState([]);
  const toggle = (t) =>
    setPicked(picked.includes(t) ? picked.filter((x) => x !== t) : [...picked, t]);
  const brief = `Hi InteractUp, ${org || "our organisation"} (${type}) would like to discuss: ${picked.join(", ") || "a partnership"}.`;

  return (
    <section id={id} className="panel">
      <h2>{title}</h2>
      <label>
        {type} name
        <input value={org} onChange={(e) => setOrg(e.target.value)} />
      </label>
      <div className="row">
        {tracks[type].map((t) => (
          <button key={t} aria-pressed={picked.includes(t)} onClick={() => toggle(t)}>{t}</button>
        ))}
      </div>
      <blockquote>{brief}</blockquote>
      <a className="btn" target="_blank" rel="noreferrer"
        href={`${WHATSAPP}?text=${encodeURIComponent(brief)}`}>
        Send this brief
      </a>
    </section>
  );
}