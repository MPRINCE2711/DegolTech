function SearchBar({ query, onChange, onClear }) {
  return (
    <div className="search-bar">
      <label htmlFor="recipe-search">Search Recipes</label>
      <input
        id="recipe-search"
        type="search"
        value={query}
        placeholder="e.g. pizza, pasta, chicken..."
        onChange={(e) => onChange(e.target.value)}
      />
      {query && (
        <button type="button" className="btn btn-secondary" onClick={onClear}>
          Clear
        </button>
      )}
    </div>
  );
}

export default SearchBar;
