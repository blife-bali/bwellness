"use client";

import { motion, type Variants } from "framer-motion";
import { EASE_EXPO, viewportOnce } from "@/components/motion/presets";
import styles from "./AnimatedText.module.css";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  stagger?: number;
  delay?: number;
  /** 'word' splits by word, 'line' splits by explicit newline */
  split?: "word" | "line";
  once?: boolean;
};

const parent = (stagger: number, delay: number): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

const child: Variants = {
  hidden: { y: "115%" },
  show: {
    y: "0%",
    transition: { duration: 1, ease: EASE_EXPO },
  },
};

export default function AnimatedText({
  text,
  as = "h2",
  className,
  stagger = 0.08,
  delay = 0,
  split = "word",
  once = true,
}: Props) {
  const Tag = motion[as];
  const units = split === "line" ? text.split("\n") : text.split(" ");

  return (
    <Tag
      className={`${styles.wrap} ${className ?? ""}`.trim()}
      variants={parent(stagger, delay)}
      initial="hidden"
      whileInView="show"
      viewport={once ? viewportOnce : { amount: 0.25 }}
    >
      {units.map((unit, i) => (
        <span key={i} className={styles.line}>
          <motion.span variants={child} className={styles.inner}>
            {unit}
            {split === "word" && i < units.length - 1 ? "\u00A0" : null}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
