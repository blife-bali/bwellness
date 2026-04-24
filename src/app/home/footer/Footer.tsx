"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SocialLinks from "@/components/common/SocialLinks";
import { EASE, viewportOnce } from "@/components/motion/presets";
import { BRAND } from "@/lib/constants";
import styles from "./Footer.module.css";

const links = [
  { label: "Home", href: "#home" },
  { label: "First Step", href: "#first-step" },
  { label: "Second Step", href: "#second-step" },
  { label: "Philosophy", href: "#why-self-care" },
  { label: "Community", href: "#community" },
  { label: "Book Now", href: "#book-now" },
];

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Container size="wide">
        <div className={styles.grid}>
          <div className={styles.col}>
            <p className={styles.sectionLabel}>Contact</p>
            <p className={styles.contact}>
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            </p>
            <p className={styles.contact}>
              <a href={`tel:${BRAND.phone.replace(/\s/g, "")}`}>
                {BRAND.phone}
              </a>
            </p>
            <p className={styles.location}>{BRAND.location}</p>
          </div>

          <div className={styles.col}>
            <p className={styles.sectionLabel}>Navigate</p>
            <ul className={styles.links}>
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={styles.link}>
                    <span className={styles.linkArrow} aria-hidden="true">
                      →
                    </span>
                    <span className={styles.linkInner}>
                      <span>{l.label}</span>
                      <span aria-hidden="true">{l.label}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <p className={styles.sectionLabel}>Follow</p>
            <SocialLinks />
            <p className={styles.note}>
              We send a monthly letter on stillness, breath, and sustainable
              practice. Never noise.
            </p>
          </div>
        </div>

        <motion.div
          className={styles.wordmarkWrap}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 1.6, ease: EASE }}
          aria-hidden="true"
        >
          <span className={styles.wordmark}>Heals</span>
        </motion.div>

        <div className={styles.base}>
          <span>
            © {year} {BRAND.name} Studio. {BRAND.tagline}
          </span>
          <span className={styles.baseRight}>
            <span className={styles.dot} aria-hidden="true" />
            Crafted in Indonesia
          </span>
        </div>
      </Container>
    </footer>
  );
}
