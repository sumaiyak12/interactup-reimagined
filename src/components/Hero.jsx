import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import VoiceLine from "./VoiceLine";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const a = useTransform(p, [0, 0.25, 0.33], [1, 1, 0]);
  const b = useTransform(p, [0.3, 0.38, 0.6, 0.68], [0, 1, 1, 0]);
  const c = useTransform(p, [0.65, 0.75], [0, 1]);

  return (
    <section ref={ref} className="hero">
      <div className="stage">
        <VoiceLine progress={p} />
        <div className="lines">
          <motion.h1 style={{ opacity: a }}>Everyone starts quiet.</motion.h1>
          <motion.h2 style={{ opacity: b }}>Then you say one thing.</motion.h2>
          <motion.h2 style={{ opacity: c }}>Now the room is listening.</motion.h2>
        </div>
        <nav aria-label="Choose your path">
          <a href="#students">I'm a student</a>
          <a href="#colleges">I'm a college</a>
          <a href="#companies">I'm a company</a>
          <a href="#founders">I'm a founder</a>
        </nav>
      </div>
    </section>
  );
}