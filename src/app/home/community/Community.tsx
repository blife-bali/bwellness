"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import AnimatedText from "@/components/ui/AnimatedText";
import SectionLabel from "@/components/ui/SectionLabel";
import Marquee from "@/components/ui/Marquee";
import {
  EASE,
  viewportOnce,
} from "@/components/motion/presets";
import styles from "./Community.module.css";

const phrases = [
  "Centered minds",
  "Stronger bodies",
  "Shared growth",
  "Sustainable calm",
  "Quiet confidence",
  "Breath before reaction",
];

const testimonials = [
  {
    quote:
      "For the first time in years, my evenings don't feel like catching my breath. Heals didn't add something to my life — it removed the static.",
    author: "Kirana W.",
    role: "Founder · Jakarta",
  },
  {
    quote:
      "The practice is simple; the effect is not. I sleep deeper, move lighter, and speak more honestly.",
    author: "Arman R.",
    role: "Architect · Bali",
  },
  {
    quote:
      "It's rare to find a space that respects both the body and the hour of day. This one does.",
    author: "Maya T.",
    role: "Writer · Yogyakarta",
  },
];

export default function Community() {
  return (
    <section id="community" className={styles.section}>
      <div className={styles.marqueeRow}>
        <Marquee speed={42}>
          {phrases.map((p) => (
            <span key={p} className={styles.marqueeItem}>
              {p}
              <span className={styles.marqueeDot} aria-hidden="true">✦</span>
            </span>
          ))}
        </Marquee>
      </div>
      <div className={styles.marqueeRowAlt}>
        <Marquee speed={52} reverse>
          {phrases
            .slice()
            .reverse()
            .map((p) => (
              <span key={p} className={styles.marqueeItemAlt}>
                {p}
                <span className={styles.marqueeDot} aria-hidden="true">◦</span>
              </span>
            ))}
        </Marquee>
      </div>

      <Container size="wide">
        <div className={styles.grid}>
          <div className={styles.left}>
            <SectionLabel index="04" label="Community" />

            <h2 className={styles.title}>
              <AnimatedText
                text="Heal better,"
                as="span"
                className={styles.titleLine}
              />
              <br />
              <AnimatedText
                text="together."
                as="span"
                className={`${styles.titleLine} ${styles.italic}`}
                delay={0.08}
              />
            </h2>

            <motion.p
              className={styles.lede}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 1, ease: EASE, delay: 0.15 }}
            >
              Real change deepens in good company. Our circle is a quiet
              one — small cohorts, honest conversations, practice held over
              seasons, not weekends.
            </motion.p>

            <motion.dl
              className={styles.metrics}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 1, ease: EASE, delay: 0.25 }}
            >
              <div>
                <dt>Current cohort</dt>
                <dd>84 members</dd>
              </div>
              <div>
                <dt>Avg. retention</dt>
                <dd>11 months</dd>
              </div>
              <div>
                <dt>Guided sessions / wk</dt>
                <dd>14</dd>
              </div>
            </motion.dl>
          </div>

          <div className={styles.right}>
            {testimonials.map((t, i) => (
              <motion.figure
                key={t.author}
                className={styles.card}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{
                  duration: 1,
                  ease: EASE,
                  delay: i * 0.12,
                }}
              >
                <span className={styles.quoteMark} aria-hidden="true">
                  &ldquo;
                </span>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <span className={styles.author}>{t.author}</span>
                  <span className={styles.role}>{t.role}</span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
