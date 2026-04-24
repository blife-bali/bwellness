"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Container from "@/components/ui/Container";
import AnimatedText from "@/components/ui/AnimatedText";
import SectionLabel from "@/components/ui/SectionLabel";
import TiltCard from "./TiltCard";
import {
  EASE,
  EASE_EXPO,
  viewportOnce,
} from "@/components/motion/presets";
import styles from "./WhySelfCare.module.css";
import tiltStyles from "./TiltCard.module.css";

const cards = [
  {
    kana: "氣",
    index: "01",
    title: "The Energy Reset",
    body: "Recovery is fuel, not reward. Regular pauses protect your capacity before burnout can quietly arrive.",
    accent: "gold",
  },
  {
    kana: "心",
    index: "02",
    title: "The Mental Balance",
    body: "When the inner state is steady, pressure becomes information — not something to defend against.",
    accent: "sage",
  },
  {
    kana: "年",
    index: "03",
    title: "A Future Invested",
    body: "Small rituals today compound into resilient years — strength that ages with you, not against you.",
    accent: "gold",
  },
] as const;

export default function WhySelfCare() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  return (
    <section id="why-self-care" ref={ref} className={styles.section}>
      <motion.div
        className={styles.backdrop}
        style={{ y: bgY }}
        aria-hidden="true"
      />

      <Container size="wide">
        <div className={styles.header}>
          <SectionLabel index="03" label="Why it matters" />

          <h2 className={styles.title}>
            <AnimatedText
              text="Self care is"
              as="span"
              className={styles.titleLine}
            />
            <br />
            <AnimatedText
              text="not"
              as="span"
              className={`${styles.titleLine} ${styles.italic}`}
              delay={0.06}
            />{" "}
            <AnimatedText
              text="a luxury."
              as="span"
              className={styles.titleLine}
              delay={0.12}
            />
          </h2>

          <motion.p
            className={styles.lede}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 1, ease: EASE, delay: 0.2 }}
          >
            It is infrastructure. The quiet practice that keeps you able to
            show up — for work, relationships, and the life you&apos;re slowly
            building.
          </motion.p>
        </div>

        <div className={styles.grid}>
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{
                duration: 1.1,
                ease: EASE_EXPO,
                delay: i * 0.12,
              }}
            >
              <TiltCard className={`${tiltStyles.card} ${tiltStyles[card.accent]}`}>
                <div className={tiltStyles.cardTop}>
                  <span className={tiltStyles.cardIndex}>{card.index}</span>
                  <span className={tiltStyles.cardKana}>{card.kana}</span>
                </div>
                <h3 className={tiltStyles.cardTitle}>{card.title}</h3>
                <p className={tiltStyles.cardBody}>{card.body}</p>
                <div className={tiltStyles.cardFoot}>
                  <span className={tiltStyles.cardFootLabel}>Principle</span>
                  <span className={tiltStyles.cardFootArrow} aria-hidden="true">
                    →
                  </span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
