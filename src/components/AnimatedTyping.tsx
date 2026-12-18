"use client";

import { useEffect, useState } from "react";

const phrases = [
  "Full Stack MERN Developer",
  "React | Next.js | Node.js | Express.js | MongoDB",
  "Building Fast, Scalable & Modern Web Apps",
  "MERN apps, built from idea to launch.",
  "From MongoDB schemas to deployment.",
  "Open to Opportunities & Collaboration",
];

export function AnimatedTyping() {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [letterIndex, setLetterIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [paused, setPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const currentPhrase = phrases[phraseIndex];
    const delay = paused ? 900 : deleting ? 60 : 120;

    const timeout = window.setTimeout(() => {
      if (paused) {
        setPaused(false);
        setDeleting(true);
      } else if (deleting) {
        const nextLetterIndex = letterIndex - 1;
        setText(currentPhrase.slice(0, nextLetterIndex));
        setLetterIndex(nextLetterIndex);
        if (nextLetterIndex === 0) {
          setDeleting(false);
          setPhraseIndex((current) => (current + 1) % phrases.length);
        }
      } else {
        const nextLetterIndex = letterIndex + 1;
        setText(currentPhrase.slice(0, nextLetterIndex));
        setLetterIndex(nextLetterIndex);
        if (nextLetterIndex === currentPhrase.length) {
          setPaused(true);
        }
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [letterIndex, deleting, phraseIndex, paused, prefersReducedMotion]);

  return (
    <span className="inline-flex items-center gap-2 text-xl font-medium text-sky-300 sm:text-2xl">
      <span>{prefersReducedMotion ? phrases[0] : text}</span>
      <span className="h-8 animate-pulse border-r border-sky-300/80" />
    </span>
  );
}
