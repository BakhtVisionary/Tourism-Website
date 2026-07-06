import styles from "./HeroBanner.module.css";

// Receives a single callback prop from App to scroll/focus the search field —
// a small, deliberate example of a parent handing a child a way to affect
// state that actually lives higher up the tree.
export default function HeroBanner({ onExplore, tourCount }) {
  return (
    <section id="home" className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.eyebrow}>Northern Pakistan, done properly</p>
        <h1 className={styles.headline}>
          Swat to Skardu.
          <br />
          Hunza to Neelum.
          <br />
          <span>No rushed itineraries.</span>
        </h1>
        <p className={styles.subtext}>
          Sarhad runs small-group trips across Khyber Pakhtunkhwa,
          Gilgit-Baltistan, and Azad Kashmir — currently {tourCount} routes on
          the board, from a weekend at Mahodand Lake to the trek up to Fairy
          Meadows.
        </p>
        <button className={styles.cta} onClick={onExplore}>
          Browse expeditions <span aria-hidden="true">↓</span>
        </button>
      </div>

      <svg
        className={styles.route}
        viewBox="0 0 1200 200"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-20 150 C 200 40, 380 220, 560 110 S 900 20, 1220 90"
          fill="none"
          stroke="var(--color-ochre)"
          strokeWidth="2"
          strokeDasharray="2 10"
          strokeLinecap="round"
        />
      </svg>
    </section>
  );
}
