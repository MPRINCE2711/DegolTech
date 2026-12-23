function ItemCard({ recipe, isSelected, onSelect }) {
  return (
    <button
      type="button"
      className={`item-card ${isSelected ? "selected" : ""}`}
      onClick={() => onSelect(recipe.id)}
    >
      <img src={recipe.image} alt={recipe.name} loading="lazy" />
      <div className="item-card-body">
        <h3>{recipe.name}</h3>
        <p>Cuisine: {recipe.cuisine}</p>
        <p>
          Rating: {recipe.rating} ★ &middot; {recipe.prepTimeMinutes} min prep
        </p>
      </div>
    </button>
  );
}

export default ItemCard;
