import ItemCard from "./ItemCard.jsx";

function ItemGrid({ recipes, selectedId, onSelect }) {
  return (
    <div className="card-grid">
      {recipes.map((recipe) => (
        <ItemCard
          key={recipe.id}
          recipe={recipe}
          isSelected={recipe.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

export default ItemGrid;
