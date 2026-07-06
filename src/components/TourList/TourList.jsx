import TourCard from "../TourCard/TourCard";
import styles from "./TourList.module.css";

// Middle layer of the props-drilling chain: App -> TourList -> TourCard.
// TourList itself holds no state — it just maps the filtered `tours` array
// (computed in App) and forwards `onSelect` to each card.
export default function TourList({ tours, onSelect }) {
  if (tours.length === 0) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyTitle}>No routes match those filters.</p>
        <p className={styles.emptyHint}>
          Try a different region, difficulty, or search term.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {tours.map((tour) => (
        <TourCard key={tour.id} tour={tour} onSelect={onSelect} />
      ))}
    </div>
  );
}
