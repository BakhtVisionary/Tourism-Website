import styles from "./AboutSection.module.css";

const STATS = [
  { value: "9", label: "years on the road" },
  { value: "20+", label: "valleys covered" },
  { value: "12", label: "max group size" },
  { value: "6,000+", label: "travelers taken" },
];

export default function AboutSection() {
  return (
    <section id="about" className={styles.about}>
      <div className={`container ${styles.grid}`}>
        <div>
          <p className="eyebrow">Why Sarhad</p>
          <h2 className={styles.heading}>
            We plan the route.
            <br />
            You take the photos.
          </h2>
          <p className={styles.copy}>
            Sarhad started in 2017 with one van and a regular run up to Swat.
            Every trip since has kept the same rule: small groups, local
            drivers who know the passes, and an itinerary that leaves room
            for a flat tyre or an extra night if the weather turns.
          </p>
        </div>

        <dl className={styles.stats}>
          {STATS.map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <dt>{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
