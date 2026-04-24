"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  useRef,
  type MouseEvent,
  type PropsWithChildren,
} from "react";
import styles from "./MagneticButton.module.css";

type Props = PropsWithChildren<{
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "ghost" | "light";
  className?: string;
  ariaLabel?: string;
  strength?: number;
}>;

export default function MagneticButton({
  children,
  href,
  onClick,
  variant = "solid",
  className,
  ariaLabel,
  strength = 0.4,
}: Props) {
  const wrapRef = useRef<HTMLElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 180, damping: 15, mass: 0.4 });
  const y = useSpring(my, { stiffness: 180, damping: 15, mass: 0.4 });
  const innerX = useTransform(x, (v) => v * 0.45);
  const innerY = useTransform(y, (v) => v * 0.45);

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    mx.set((e.clientX - cx) * strength);
    my.set((e.clientY - cy) * strength);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const classes = `${styles.btn} ${styles[variant]} ${className ?? ""}`.trim();
  const content = (
    <>
      <motion.span className={styles.inner} style={{ x: innerX, y: innerY }}>
        <span className={styles.label}>{children}</span>
        <span className={styles.arrow} aria-hidden="true">
          <svg viewBox="0 0 20 20" width="14" height="14">
            <path
              d="M4 10h11M10 5l5 5-5 5"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </motion.span>
      <span className={styles.shimmer} aria-hidden="true" />
    </>
  );

  if (href) {
    return (
      <motion.a
        ref={(node) => {
          wrapRef.current = node;
        }}
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        aria-label={ariaLabel}
        className={classes}
        style={{ x, y }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={(node) => {
        wrapRef.current = node;
      }}
      type="button"
      aria-label={ariaLabel}
      className={classes}
      style={{ x, y }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
    >
      {content}
    </motion.button>
  );
}
