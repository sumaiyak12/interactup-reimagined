import { useState } from "react";
import { questions, circles, WHATSAPP } from "../data/content";

export default function CircleMatch() {
  const [answers, setAnswers] = useState([]);
  const step = answers.length;
  const done = step === questions.length;
  const count = (k) => answers.filter((a) => a === k).length;
  const match = done && circles[Object.keys(circles).sort((a, b) => count(b) - count(a))[0]];

  return (
    <section id="students" className="panel">
      <h2>Find your circle</h2>
      {!done ? (
        <>
          <p>Question {step + 1} of {questions.length}: {questions[step].q}</p>
          <div className="row">
            {questions[step].options.map(([label, key]) => (
              <button key={label} onClick={() => setAnswers([...answers, key])}>{label}</button>
            ))}
          </div>
        </>
      ) : (
        <div aria-live="polite">
          <h3>{match.name}</h3>
          <p>{match.text}</p>
          <div className="row">
            <a className="btn" target="_blank" rel="noreferrer"
              href={`${WHATSAPP}?text=${encodeURIComponent(`Hi, I'd like to join ${match.name}.`)}`}>
              Join on WhatsApp
            </a>
            <button onClick={() => setAnswers([])}>Start again</button>
          </div>
        </div>
      )}
    </section>
  );
}