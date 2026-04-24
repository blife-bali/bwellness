"use client";

import { motion } from "framer-motion";
import { Children, Fragment, type ReactNode } from "react";
import styles from "./Marquee.module.css";

type Props = {
  children: ReactNode;
  speed?: number;
  reverse?: boolean;
  className?: string;
  /** Number of times the children set repeats — ensures seamless loop */
  repeat?: number;
};

export default function Marquee({
  children,
  speed = 38,
  reverse = false,
  className,
  repeat = 4,
}: Props) {
  const items = Array.from({ length: repeat });
  const childNodes = Children.toArray(children);

  return (
    <div className={`${styles.track} ${className ?? ""}`.trim()} aria-hidden="true">
      <motion.div
        className={styles.row}
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {items.map((_, i) => (
          <div key={i} className={styles.group}>
            {childNodes.map((child, childIndex) => (
              <Fragment key={`${i}-${childIndex}`}>{child}</Fragment>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
