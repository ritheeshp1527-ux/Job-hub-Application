import React from "react";

/**
 * props:
 *  filters: { types: Set, locations: Set, levels: Set }
 *  onToggle(key, value)
 *  onClearAll()
 */
export default function SidebarFilters({ filters, onToggle, onClearAll }) {
  const types = ["Full Time", "Part Time", "Contract", "Remote"];
  const locations = ["San Francisco", "New York", "London", "Berlin", "Remote"];
  const levels = ["Entry", "Mid", "Senior"];

  return (
    <div className="sidebar">
      <div className="filter-block">
        <h4>Job Type</h4>
        {types.map((t) => (
          <label key={t} className="chk">
            <input
              type="checkbox"
              checked={filters.types.has(t)}
              onChange={() => onToggle("type", t)}
            />
            {t}
            <span className="count">({Math.floor(Math.random()*300)})</span>
          </label>
        ))}
      </div>

      <div className="filter-block">
        <h4>Location</h4>
        {locations.map((l) => (
          <label key={l} className="chk">
            <input
              type="checkbox"
              checked={filters.locations.has(l)}
              onChange={() => onToggle("location", l)}
            />
            {l}
            <span className="count">({Math.floor(Math.random()*200)})</span>
          </label>
        ))}
      </div>

      <div className="filter-block">
        <h4>Experience Level</h4>
        {levels.map((lv) => (
          <label key={lv} className="chk">
            <input
              type="checkbox"
              checked={filters.levels.has(lv)}
              onChange={() => onToggle("level", lv)}
            />
            {lv} Level
            <span className="count">({Math.floor(Math.random()*100)})</span>
          </label>
        ))}
      </div>

      <div style={{ marginTop: 12 }}>
        <button className="btn ghost small" onClick={onClearAll}>
          Clear filters
        </button>
      </div>
    </div>
  );
}
