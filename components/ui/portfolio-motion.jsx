"use client";
import { motion, useReducedMotion, useScroll } from "framer-motion";
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX: scrollYProgress }}
      aria-hidden="true"
    />
  );
}
export function RevealItem({ children, className, delay = 0, as = "div", direction = "up" }) {
  const reduced = useReducedMotion();
  const MotionElement = as === "article" ? motion.article : motion.div;
  const offset = direction === "left" ? -42 : direction === "right" ? 42 : 26;
  return (
    <MotionElement
      className={className}
      initial={
        reduced
          ? false
          : { opacity: 0, x: direction === "up" ? 0 : offset, y: direction === "up" ? 26 : 0 }
      }
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, amount: 0.18 }}
      transition={{
        duration: reduced ? 0 : 0.48,
        delay: reduced ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </MotionElement>
  );
}
export function InteractiveCard({ children, className }) {
  const reduced = useReducedMotion();
  function move(event) {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    event.currentTarget.style.setProperty("--pointer-x", `${x * 100}%`);
    event.currentTarget.style.setProperty("--pointer-y", `${y * 100}%`);
    if (event.currentTarget.classList.contains("project-card")) {
      event.currentTarget.style.setProperty("--tilt-x", `${(x - 0.5) * 4}deg`);
      event.currentTarget.style.setProperty("--tilt-y", `${(0.5 - y) * 4}deg`);
    }
  }
  function reset(event) {
    event.currentTarget.style.setProperty("--pointer-x", "50%");
    event.currentTarget.style.setProperty("--pointer-y", "50%");
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  }
  return (
    <motion.article className={className} onPointerMove={move} onPointerLeave={reset}>
      {children}
    </motion.article>
  );
}
