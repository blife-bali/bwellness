"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Container from "@/components/ui/Container";
import AnimatedText from "@/components/ui/AnimatedText";
import MagneticButton from "@/components/ui/MagneticButton";
import SectionLabel from "@/components/ui/SectionLabel";
import Marquee from "@/components/ui/Marquee";
import {
  EASE,
  viewportOnce,
} from "@/components/motion/presets";
import { WHATSAPP_LINK } from "@/lib/constants";
import styles from "./BookNow.module.css";

export default function BookNow() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const orbY = useTransform(scrollYProgress, [0, 1], ["-15%", "20%"]);
  const orbScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 1.05]);

  return (
    <section id="book-now" ref={ref} className={styles.section}>
      <motion.div
        className={styles.orb}
        style={{ y: orbY, scale: orbScale }}
        aria-hidden="true"
      />
      <div className={styles.vignette} aria-hidden="true" />

      <Container size="wide">
        <div className={styles.inner}>
          <SectionLabel index="05" label="Begin the ritual" />

          <h2 className={styles.title}>
            <AnimatedText
              text="Ready to begin"
              as="span"
              className={styles.titleLine}
            />
            <br />
            <AnimatedText
              text="your"
              as="span"
              className={styles.titleLine}
              delay={0.06}
            />{" "}
            <AnimatedText
              text="healing"
              as="span"
              className={`${styles.titleLine} ${styles.italic}`}
              delay={0.11}
            />
            <br />
            <AnimatedText
              text="journey?"
              as="span"
              className={styles.titleLine}
              delay={0.18}
            />
          </h2>

          <motion.p
            className={styles.lede}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 1, ease: EASE, delay: 0.25 }}
          >
            Start with a single step. One breath, one session, one
            conversation. We&apos;ll meet you where you are.
          </motion.p>

          <motion.div
            className={styles.actions}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 1, ease: EASE, delay: 0.35 }}
          >
            <MagneticButton href={WHATSAPP_LINK} variant="light">
              Book a session
            </MagneticButton>
            <a href={WHATSAPP_LINK} className={styles.chat}>
              <span className={styles.chatIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16">
                  <path
                    d="M21 12a9 9 0 1 1-3.6-7.2L21 3l-.9 3.6A8.96 8.96 0 0 1 21 12Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span>Or chat on WhatsApp</span>
            </a>
          </motion.div>

          <motion.div
            className={styles.meta}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 1, ease: EASE, delay: 0.5 }}
          >
            <div>
              <span className={styles.metaLabel}>Response time</span>
              <span className={styles.metaValue}>Within the hour</span>
            </div>
            <div>
              <span className={styles.metaLabel}>Languages</span>
              <span className={styles.metaValue}>English · Bahasa</span>
            </div>
            <div>
              <span className={styles.metaLabel}>First session</span>
              <span className={styles.metaValue}>Complimentary intro call</span>
            </div>
          </motion.div>
        </div>
      </Container>

      <div className={styles.marquee}>
        <Marquee speed={48}>
          <span className={styles.marqueeItem}>Book a session</span>
          <span className={styles.marqueeDot}>✦</span>
          <span className={styles.marqueeItem}>Return to yourself</span>
          <span className={styles.marqueeDot}>✦</span>
          <span className={styles.marqueeItem}>One breath at a time</span>
          <span className={styles.marqueeDot}>✦</span>
          <span className={styles.marqueeItem}>Heals · Est. MMXIX</span>
          <span className={styles.marqueeDot}>✦</span>
        </Marquee>
      </div>
    </section>
  );
}
