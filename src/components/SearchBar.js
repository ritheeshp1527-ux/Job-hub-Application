import React from "react";

export default function SearchBar({
  query,
  onQuery,
  sort,
  onSort,
  onResetSort
}) {
  return (
    <div className="searchbar">
      <input
        value={query}
        onChange={(e) => onQuery(e.target.value)}
        placeholder="Search by title, company, or location..."
      />
      <div className="search-controls">
        <select value={sort} onChange={(e) => onSort(e.target.value)}>
          <option value="date_desc">Newest</option>
          <option value="date_asc">Oldest</option>
          <option value="title_asc">Title A→Z</option>
        </select>
        <button className="btn ghost small" onClick={onResetSort}>Reset</button>
      </div>
    </div>
  );
}
