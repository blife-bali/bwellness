import type { ButtonHTMLAttributes, PropsWithChildren } from "react";
import styles from "./Button.module.css";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  asLink?: boolean;
  href?: string;
};

export default function Button({
  children,
  asLink,
  href,
  className,
  ...props
}: PropsWithChildren<ButtonProps>) {
  if (asLink && href) {
    return (
      <a className={`${styles.button} ${className ?? ""}`.trim()} href={href}>
        {children}
      </a>
    );
  }

  return (
    <button className={`${styles.button} ${className ?? ""}`.trim()} {...props}>
      {children}
    </button>
  );
}
