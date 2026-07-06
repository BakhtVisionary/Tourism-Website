import styles from "./Footer.module.css";

const SOCIALS = [
  { label: "Instagram", href: "#" },
  { label: "YouTube", href: "#" },
  { label: "WhatsApp", href: "#" },
];

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <p className={styles.logo}>
            Sarhad <em>Expeditions</em>
          </p>
          <p className={styles.tagline}>
            Guided trips across the north — Swat to Skardu, Hunza to Neelum.
          </p>
        </div>

        <div>
          <p className={styles.heading}>Contact</p>
          <p className={styles.line}>hello@sarhad-expeditions.example</p>
          <p className={styles.line}>+92 300 1234567</p>
          <p className={styles.line}>F-7 Markaz, Islamabad</p>
        </div>

        <div>
          <p className={styles.heading}>Follow the trail</p>
          <ul className={styles.socials}>
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a href={s.href}>{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <span>© {new Date().getFullYear()} Sarhad Expeditions</span>
        <span>Static demo — mock data only</span>
      </div>
    </footer>
  );
}
