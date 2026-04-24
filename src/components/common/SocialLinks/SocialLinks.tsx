import styles from "./SocialLinks.module.css";

const social = [
  { label: "Instagram", href: "#" },
  { label: "WhatsApp", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "X", href: "#" },
];

export default function SocialLinks() {
  return (
    <ul className={styles.wrap}>
      {social.map((item) => (
        <li key={item.label}>
          <a href={item.href} className={styles.link}>
            <span>{item.label}</span>
            <span aria-hidden="true">{item.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
