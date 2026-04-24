import type { PropsWithChildren } from "react";
import styles from "./Container.module.css";

type Props = PropsWithChildren<{
  size?: "default" | "wide" | "narrow";
  className?: string;
}>;

export default function Container({ children, size = "default", className }: Props) {
  const sizeClass =
    size === "wide" ? styles.wide : size === "narrow" ? styles.narrow : "";
  return (
    <div className={`${styles.container} ${sizeClass} ${className ?? ""}`.trim()}>
      {children}
    </div>
  );
}
