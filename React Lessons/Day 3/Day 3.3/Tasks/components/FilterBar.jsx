function FilterBar({ activeFilter, onChange, counts }) {
  const options = [
    { key: "All", label: `All (${counts.all})` },
    { key: "Active", label: `Active (${counts.active})` },
    { key: "Completed", label: `Completed (${counts.completed})` },
  ];

  return (
    <div className="filter-bar" role="group" aria-label="Course status filter">
      {options.map((opt) => (
        <button
          key={opt.key}
          type="button"
          className={`btn ${activeFilter === opt.key ? "btn-active" : "btn-secondary"}`}
          onClick={() => onChange(opt.key)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
