import styles from "./TourCard.module.css";

// Receives one `tour` object (drilled down from App -> TourList -> here)
// plus an `onSelect` callback drilled the same way, so clicking a card can
// tell the top-level App which tour to show details for.
export default function TourCard({ tour, onSelect }) {
  const { title, location, image, price, duration, difficulty, rating } = tour;

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={image} alt={title} loading="lazy" />
        <span className={styles.stamp}>{difficulty}</span>
      </div>

      <div className={styles.body}>
        <p className={styles.location}>{location}</p>
        <h3 className={styles.title}>{title}</h3>

        <div className={styles.perforation} aria-hidden="true" />

        <dl className={styles.manifest}>
          <div>
            <dt>Duration</dt>
            <dd>{duration}d</dd>
          </div>
          <div>
            <dt>Rating</dt>
            <dd>★ {rating}</dd>
          </div>
          <div>
            <dt>From</dt>
            <dd>Rs {price.toLocaleString()}</dd>
          </div>
        </dl>

        <button className={styles.detailsBtn} onClick={() => onSelect(tour.id)}>
          View itinerary →
        </button>
      </div>
    </article>
  );
}
