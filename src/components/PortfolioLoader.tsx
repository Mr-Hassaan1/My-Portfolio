"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function PortfolioLoader() {
  const [isVisible, setIsVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timeout = window.setTimeout(
      () => setIsVisible(false),
      prefersReducedMotion ? 0 : 300,
    );

    return () => window.clearTimeout(timeout);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          className="portfolio-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: prefersReducedMotion ? 0 : 0.18,
              ease: "easeInOut",
            },
          }}
        >
          <div className="portfolio-loader-content">
            <div className="loader-emblem" aria-hidden="true">
              <span className="loader-orbit loader-orbit-one" />
              <span className="loader-orbit loader-orbit-two" />
              <span className="loader-orbit loader-orbit-three" />
              <span className="loader-emblem-core">MHT</span>
              <span className="loader-orbit-dot" />
            </div>

            <div className="loader-copy">
              <p className="loader-wordmark">
                MUHAMMAD <span>HASSAAN TAHIR</span>
              </p>
              <p className="loader-subtitle">Crafting digital experiences</p>
            </div>

            <div className="loader-progress" aria-hidden="true">
              <span />
            </div>
            <div className="loader-caption" aria-hidden="true">
              <span>PORTFOLIO INITIALIZING</span>
              <span className="loader-ellipsis">...</span>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
