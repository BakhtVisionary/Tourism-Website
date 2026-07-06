import styles from "./SearchFilter.module.css";
import { regions, difficulties } from "../../data/tours";

// This component owns NO state. searchTerm/region/difficulty and their
// setter callbacks all live in App and are passed down — classic controlled
// component / props-drilling pattern instead of Context.
export default function SearchFilter({
  searchTerm,
  onSearchChange,
  region,
  onRegionChange,
  difficulty,
  onDifficultyChange,
  resultCount,
}) {
  return (
    <div className={styles.bar}>
      <div className={styles.searchBox}>
        <span className={styles.icon} aria-hidden="true">
          ⌕
        </span>
        <input
          type="text"
          placeholder="Search by name or location…"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search expeditions"
        />
      </div>

      <div className={styles.selects}>
        <label className={styles.selectGroup}>
          <span>Region</span>
          <select value={region} onChange={(e) => onRegionChange(e.target.value)}>
            {regions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.selectGroup}>
          <span>Difficulty</span>
          <select
            value={difficulty}
            onChange={(e) => onDifficultyChange(e.target.value)}
          >
            {difficulties.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className={styles.count}>
        {resultCount} {resultCount === 1 ? "route" : "routes"}
      </p>
    </div>
  );
}
