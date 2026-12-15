import { useState } from "react";
import FilterPanel, { INITIAL_FILTERS } from "../components/FilterPanel";
import MapView from "../components/MapView";

export default function Home() {
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  return (
    <div className="home-container">
      <FilterPanel
        filters={filters}
        onChange={setFilters}
        onReset={handleResetFilters}
      />
      <MapView filters={filters} />
    </div>
  );
}
