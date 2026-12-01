"use client";

import { motion, useReducedMotion } from "framer-motion";

const easing = [0.22, 1, 0.36, 1];

/**
 * Animates a heading character-by-character when it first enters the viewport.
 * `viewport.once` keeps the effect from replaying while the visitor scrolls.
 */
export default function LetterDrop({ children }) {
  const reducedMotion = useReducedMotion();
  const text = String(children);

  return (
    <motion.span
      className="letter-drop"
      aria-label={text}
      initial={reducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.55 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.018, delayChildren: 0.04 } },
      }}
    >
      {Array.from(text).map((character, index) => (
        character === " " ? (
          <span className="letter-drop-space" aria-hidden="true" key={`${character}-${index}`}> </span>
        ) : (
          <motion.span
            className="letter-drop-character"
            aria-hidden="true"
            key={`${character}-${index}`}
            variants={{
              hidden: { opacity: 0, y: "-0.85em", rotateX: -28 },
              visible: { opacity: 1, y: 0, rotateX: 0 },
            }}
            transition={{ duration: 0.58, ease: easing }}
          >
            {character}
          </motion.span>
        )
      ))}
    </motion.span>
  );
}
