function TaskFilter({
  statusFilter,
  onStatusFilterChange,
  categoryFilter,
  onCategoryFilterChange,
  sortBy,
  onSortChange,
  search,
  onSearchChange,
  searchRef,
}) {
  const filters = ["All", "Active", "Completed"];

  return (
    <section className="panel">
      <div className="filter-toolbar">
        <div className="filter-group" role="group" aria-label="Status filters">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              className={`btn btn-sm ${
                statusFilter === item ? "btn-active" : "btn-secondary"
              }`}
              onClick={() => onStatusFilterChange(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="filter-group">
          <input
            ref={searchRef}
            type="search"
            value={search}
            aria-label="Search tasks"
            placeholder="Search tasks... (press /)"
            onChange={(e) => onSearchChange(e.target.value)}
          />

          <select
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => onCategoryFilterChange(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Study">Study</option>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
          </select>

          <select
            aria-label="Sort tasks"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="manual">Manual Order</option>
            <option value="priority">Sort by Priority</option>
          </select>
        </div>
      </div>
    </section>
  );
}

export default TaskFilter;
