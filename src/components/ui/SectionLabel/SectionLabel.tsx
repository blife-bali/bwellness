"use client";

import { motion } from "framer-motion";
import { EASE, viewportOnce } from "@/components/motion/presets";
import styles from "./SectionLabel.module.css";

type Props = {
  index?: string;
  label: string;
  className?: string;
};

export default function SectionLabel({ index, label, className }: Props) {
  return (
    <motion.div
      className={`${styles.wrap} ${className ?? ""}`.trim()}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <span className={styles.dot} aria-hidden="true" />
      {index ? <span className={styles.index}>{index}</span> : null}
      <span className={styles.label}>{label}</span>
    </motion.div>
  );
}
