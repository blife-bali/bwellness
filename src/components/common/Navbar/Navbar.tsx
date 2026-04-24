"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { EASE } from "@/components/motion/presets";
import { NAV_LINKS, WHATSAPP_LINK } from "@/lib/constants";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 80);
  });

  return (
    <>
      <motion.header
        className={`${styles.header} ${scrolled ? styles.scrolled : ""}`.trim()}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 0.4 }}
      >
        <div className={styles.inner}>
          <a className={styles.brand} href="#home" aria-label="Heals home">
            <span className={styles.brandMark} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20">
                <path
                  d="M12 3c3 4 3 8 0 12-3-4-3-8 0-12z"
                  fill="currentColor"
                  opacity="0.9"
                />
                <path
                  d="M5 15c5 2 9 2 14 0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className={styles.brandText}>Heals</span>
          </a>

          <nav className={styles.links} aria-label="Primary">
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} className={styles.link}>
                <span className={styles.linkInner}>
                  <span>{item.label}</span>
                  <span aria-hidden="true">{item.label}</span>
                </span>
              </a>
            ))}
          </nav>

          <div className={styles.right}>
            <a
              href={WHATSAPP_LINK}
              className={styles.book}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={styles.bookLabel}>Book a Session</span>
              <span className={styles.bookDot} aria-hidden="true" />
            </a>
            <button
              type="button"
              className={styles.burger}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span data-open={open} />
              <span data-open={open} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className={styles.sheet}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <motion.nav
              className={styles.sheetNav}
              initial={{ y: 40 }}
              animate={{ y: 0 }}
              exit={{ y: 40 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              {NAV_LINKS.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: EASE, delay: 0.08 * i }}
                >
                  <span className={styles.sheetIndex}>
                    0{i + 1}
                  </span>
                  {item.label}
                </motion.a>
              ))}
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
