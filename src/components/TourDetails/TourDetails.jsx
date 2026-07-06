import { useEffect } from "react";
import styles from "./TourDetails.module.css";

// App looks up the full tour object by id and passes it straight in — no
// route params needed for this single-page layout, but the same prop shape
// would work if this were swapped for a React Router page.
export default function TourDetails({ tour, onClose }) {
  useEffect(() => {
    const handleKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!tour) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.panel}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={tour.title}
      >
        <button className={styles.close} onClick={onClose} aria-label="Close">
          ✕
        </button>

        <img src={tour.image} alt={tour.title} className={styles.image} />

        <div className={styles.content}>
          <p className={styles.location}>{tour.location}</p>
          <h2 className={styles.title}>{tour.title}</h2>
          <p className={styles.description}>{tour.description}</p>

          <div className={styles.manifest}>
            <div>
              <dt>Duration</dt>
              <dd>{tour.duration} days</dd>
            </div>
            <div>
              <dt>Difficulty</dt>
              <dd>{tour.difficulty}</dd>
            </div>
            <div>
              <dt>Rating</dt>
              <dd>
                ★ {tour.rating} ({tour.reviews})
              </dd>
            </div>
            <div>
              <dt>From</dt>
              <dd>Rs {tour.price.toLocaleString()}</dd>
            </div>
          </div>

          <button className={styles.cta}>Request to join</button>
        </div>
      </div>
    </div>
  );
}
