"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Container from "@/components/ui/Container";
import AnimatedText from "@/components/ui/AnimatedText";
import SectionLabel from "@/components/ui/SectionLabel";
import MagneticButton from "@/components/ui/MagneticButton";
import {
  EASE,
  EASE_EXPO,
  viewportOnce,
} from "@/components/motion/presets";
import styles from "./SecondStep.module.css";

const practices = [
  {
    time: "07:00",
    name: "Morning stillness",
    body: "A five-minute breath return before the first message of the day touches you.",
  },
  {
    time: "12:30",
    name: "Noon re-centering",
    body: "A quiet reset that catches stress before it shapes the afternoon.",
  },
  {
    time: "21:00",
    name: "Evening release",
    body: "A journaled exhale that lets the day close without carrying it into sleep.",
  },
];

export default function SecondStep() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const numberY = useTransform(scrollYProgress, [0, 1], ["20%", "-30%"]);
  const numberOpacity = useTransform(scrollYProgress, [0, 0.4, 1], [0, 1, 0.4]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);

  return (
    <section id="second-step" ref={ref} className={styles.section}>
      <Container size="wide">
        <div className={styles.grid}>
          {/* Left — text */}
          <div className={styles.leftCol}>
            <SectionLabel index="02" label="Second Step · Mind" />

            <h2 className={styles.title}>
              <AnimatedText text="Dedicating" as="span" className={styles.line} />
              <br />
              <AnimatedText
                text="the"
                as="span"
                className={styles.line}
                delay={0.05}
              />{" "}
              <AnimatedText
                text="mindset."
                as="span"
                className={`${styles.line} ${styles.italic}`}
                delay={0.1}
              />
            </h2>

            <motion.p
              className={styles.lede}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 1, ease: EASE, delay: 0.2 }}
            >
              Once the body softens, attention follows. The second step is a
              daily architecture of small practices that shape how you meet
              stress, pressure, and uncertainty — calmly, and on purpose.
            </motion.p>

            <ul className={styles.timeline}>
              {practices.map((p, i) => (
                <motion.li
                  key={p.time}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={viewportOnce}
                  transition={{
                    duration: 0.9,
                    ease: EASE,
                    delay: 0.15 + i * 0.12,
                  }}
                >
                  <span className={styles.time}>{p.time}</span>
                  <div className={styles.practiceBody}>
                    <h3>{p.name}</h3>
                    <p>{p.body}</p>
                  </div>
                </motion.li>
              ))}
            </ul>

            <motion.div
              className={styles.cta}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.9, ease: EASE, delay: 0.55 }}
            >
              <MagneticButton href="#why-self-care" variant="ghost">
                Explore the philosophy
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right — pinned art */}
          <div className={styles.rightCol}>
            <div className={styles.sticky}>
              <motion.div
                className={styles.numberWrap}
                style={{ y: numberY, opacity: numberOpacity }}
              >
                <span className={styles.numberLabel}>Chapter</span>
                <span className={styles.number}>02</span>
              </motion.div>

              <motion.div
                className={styles.art}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 1.2, ease: EASE_EXPO }}
              >
                <span className={styles.artTag}>The Mind</span>

                <motion.div className={styles.ringStack} style={{ rotate }}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <motion.span
                      key={i}
                      className={styles.ring}
                      style={{
                        width: `${100 - i * 15}%`,
                        height: `${100 - i * 15}%`,
                        opacity: 1 - i * 0.15,
                      }}
                      initial={{ scale: 0.5, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 - i * 0.15 }}
                      viewport={viewportOnce}
                      transition={{
                        duration: 1.5,
                        ease: EASE_EXPO,
                        delay: i * 0.1,
                      }}
                    />
                  ))}
                  <span className={styles.center} />
                </motion.div>

                <div className={styles.coord}>
                  <span>N 08° 30&apos;</span>
                  <span>E 115° 15&apos;</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
