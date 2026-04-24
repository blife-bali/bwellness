"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import MagneticButton from "@/components/ui/MagneticButton";
import Marquee from "@/components/ui/Marquee";
import { EASE } from "@/components/motion/presets";
import { WHATSAPP_LINK } from "@/lib/constants";
import styles from "./Hero.module.css";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);

  return (
    <section id="home" ref={ref} className={styles.hero}>
      <div className={styles.inner}>
        <motion.div className={styles.imageContainer} style={{ y: bgY, opacity }}>
          <div className={styles.vignette} aria-hidden="true" />
          <div className={styles.contentGrid}>
            <h1 className={styles.title}>Find Your Balance Here</h1>

            <div className={styles.contentRight}>
              <motion.p
                className={styles.lede}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: EASE, delay: 0.25 }}
              >
                A quiet return to the body and breath through guided rituals for
                restoration, mindful movement, and inner clarity.
              </motion.p>

              <motion.div
                className={styles.cta}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: EASE, delay: 0.35 }}
              >
                <MagneticButton href={WHATSAPP_LINK} variant="solid">
                  Book a session
                </MagneticButton>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className={styles.marquee}>
        <Marquee speed={55}>
          <span className={styles.marqueeItem}>Restorative</span>
          <span className={styles.marqueeDot}>✦</span>
          <span className={styles.marqueeItem}>Somatic</span>
          <span className={styles.marqueeDot}>✦</span>
          <span className={styles.marqueeItem}>Breathwork</span>
          <span className={styles.marqueeDot}>✦</span>
          <span className={styles.marqueeItem}>Mindful Movement</span>
          <span className={styles.marqueeDot}>✦</span>
          <span className={styles.marqueeItem}>Grounded</span>
          <span className={styles.marqueeDot}>✦</span>
        </Marquee>
      </div>
    </section>
  );
}
