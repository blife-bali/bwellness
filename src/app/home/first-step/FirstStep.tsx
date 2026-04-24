"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Container from "@/components/ui/Container";
import AnimatedText from "@/components/ui/AnimatedText";
import SectionLabel from "@/components/ui/SectionLabel";
import {
  EASE,
  EASE_EXPO,
  viewportOnce,
} from "@/components/motion/presets";
import styles from "./FirstStep.module.css";

const pillars = [
  {
    title: "Restoration",
    body: "Release the tension stored from deadlines, travel, and the quiet weight of modern life.",
  },
  {
    title: "Mobility",
    body: "Reintroduce softness to the joints and range to the spine through gentle, guided somatic work.",
  },
  {
    title: "Presence",
    body: "A body that can rest is a body that can feel. Each ritual tunes you back to the signal beneath the noise.",
  },
];

export default function FirstStep() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const numberY = useTransform(scrollYProgress, [0, 1], ["20%", "-30%"]);
  const numberOpacity = useTransform(scrollYProgress, [0, 0.4, 1], [0, 1, 0.4]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  return (
    <section id="first-step" ref={ref} className={styles.section}>
      <Container size="wide">
        <div className={styles.grid}>
          {/* Left — pinned art */}
          <div className={styles.leftCol}>
            <div className={styles.sticky}>
              <motion.div
                className={styles.numberWrap}
                style={{ y: numberY, opacity: numberOpacity }}
              >
                <span className={styles.numberLabel}>Chapter</span>
                <span className={styles.number}>01</span>
              </motion.div>

              <motion.div
                className={styles.art}
                style={{ scale: imageScale }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 1.2, ease: EASE_EXPO }}
              >
                <div className={styles.artInner}>
                  <span className={styles.artTag}>The Body</span>
                  <svg
                    viewBox="0 0 400 400"
                    className={styles.artSvg}
                    aria-hidden="true"
                  >
                    <defs>
                      <radialGradient id="g1" cx="50%" cy="40%" r="60%">
                        <stop offset="0%" stopColor="#b9a97a" stopOpacity="0.9" />
                        <stop offset="60%" stopColor="#7e845f" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#7e845f" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <motion.circle
                      cx="200"
                      cy="200"
                      r="150"
                      fill="url(#g1)"
                      initial={{ scale: 0.8 }}
                      whileInView={{ scale: 1 }}
                      viewport={viewportOnce}
                      transition={{ duration: 1.8, ease: EASE_EXPO }}
                    />
                    <motion.circle
                      cx="200"
                      cy="200"
                      r="110"
                      fill="none"
                      stroke="#2b2f1b"
                      strokeWidth="1"
                      opacity="0.25"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={viewportOnce}
                      transition={{ duration: 1.6, ease: EASE }}
                    />
                    <motion.circle
                      cx="200"
                      cy="200"
                      r="75"
                      fill="none"
                      stroke="#2b2f1b"
                      strokeWidth="1"
                      opacity="0.2"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={viewportOnce}
                      transition={{ duration: 1.6, ease: EASE, delay: 0.1 }}
                    />
                    <motion.path
                      d="M80 230 Q200 120 320 230"
                      fill="none"
                      stroke="#2b2f1b"
                      strokeWidth="1"
                      opacity="0.35"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={viewportOnce}
                      transition={{ duration: 1.8, ease: EASE, delay: 0.3 }}
                    />
                  </svg>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right — scrolling content */}
          <div className={styles.rightCol}>
            <SectionLabel index="01" label="First Step · Body" />

            <h2 className={styles.title}>
              <AnimatedText text="Reform the muscle," as="span" className={styles.line} />
              <br />
              <AnimatedText
                text="reform"
                as="span"
                className={`${styles.line} ${styles.italic}`}
                delay={0.08}
              />{" "}
              <AnimatedText
                text="the life."
                as="span"
                className={styles.line}
                delay={0.14}
              />
            </h2>

            <motion.p
              className={styles.lede}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 1, ease: EASE, delay: 0.2 }}
            >
              Transformation begins in the body. We release the tension that
              has quietly shaped your posture, your breath, and your mood —
              so energy and clarity can return on their own.
            </motion.p>

            <ul className={styles.pillars}>
              {pillars.map((p, i) => (
                <motion.li
                  key={p.title}
                  className={styles.pillar}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={{
                    duration: 0.9,
                    ease: EASE,
                    delay: 0.15 + i * 0.12,
                  }}
                >
                  <span className={styles.pillarIndex}>
                    0{i + 1}
                  </span>
                  <div className={styles.pillarBody}>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </div>
                </motion.li>
              ))}
            </ul>

            <motion.a
              href="#second-step"
              className={styles.next}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.9, ease: EASE, delay: 0.55 }}
            >
              <span>Continue to the mind</span>
              <span className={styles.nextArrow} aria-hidden="true">↓</span>
            </motion.a>
          </div>
        </div>
      </Container>
    </section>
  );
}
