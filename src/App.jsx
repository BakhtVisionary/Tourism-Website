import { useMemo, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import HeroBanner from "./components/HeroBanner/HeroBanner";
import SearchFilter from "./components/SearchFilter/SearchFilter";
import TourList from "./components/TourList/TourList";
import TourDetails from "./components/TourDetails/TourDetails";
import AboutSection from "./components/AboutSection/AboutSection";
import Footer from "./components/Footer/Footer";
import { tours } from "./data/tours";
import "./styles/tokens.css";
import "./App.css";

/**
 * App is the single source of truth for this whole page:
 *  - `tours`            static mock data (imported, not fetched)
 *  - `searchTerm`, `region`, `difficulty`   filter state
 *  - `selectedTourId`   which tour's details modal is open
 *
 * None of this uses Context. It's threaded down explicitly:
 *   App -> SearchFilter          (search/filter state + setters)
 *   App -> TourList -> TourCard  (filtered tours + onSelect callback)
 *   App -> TourDetails           (the looked-up tour object + onClose)
 * That's the props-drilling chain the brief asks to demonstrate.
 */
export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [region, setRegion] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [selectedTourId, setSelectedTourId] = useState(null);

  const filteredTours = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return tours.filter((tour) => {
      const matchesTerm =
        !term ||
        tour.title.toLowerCase().includes(term) ||
        tour.location.toLowerCase().includes(term);
      const matchesRegion = region === "All" || tour.region === region;
      const matchesDifficulty =
        difficulty === "All" || tour.difficulty === difficulty;
      return matchesTerm && matchesRegion && matchesDifficulty;
    });
  }, [searchTerm, region, difficulty]);

  const selectedTour = tours.find((t) => t.id === selectedTourId) ?? null;

  const scrollToTours = () => {
    document.getElementById("tours")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Navbar />

      <HeroBanner onExplore={scrollToTours} tourCount={tours.length} />

      <section id="tours" className="container tours-section">
        <p className="eyebrow tours-eyebrow">Current trips</p>
        <h2 className="tours-heading">Pick a route</h2>

        <SearchFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          region={region}
          onRegionChange={setRegion}
          difficulty={difficulty}
          onDifficultyChange={setDifficulty}
          resultCount={filteredTours.length}
        />

        <TourList tours={filteredTours} onSelect={setSelectedTourId} />
      </section>

      <AboutSection />
      <Footer />

      {selectedTour && (
        <TourDetails tour={selectedTour} onClose={() => setSelectedTourId(null)} />
      )}
    </>
  );
}
