import { PITCH_FORM } from "../data/content";

export default function Founders() {
  return (
    <section id="founders" className="panel">
      <h2>Test your idea out loud</h2>
      <p>Share your pitch, find co-founders and get early feedback from peers.</p>
      <a className="btn" href={PITCH_FORM} target="_blank" rel="noreferrer">Submit your pitch</a>
    </section>
  );
}