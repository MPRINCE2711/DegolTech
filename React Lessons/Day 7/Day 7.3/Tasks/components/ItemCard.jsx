import { Link } from "react-router-dom";

function ItemCard({ recipe }) {
  return (
    <Link to={`/recipes/${recipe.id}`} className="card">
      <img src={recipe.image} alt={recipe.name} loading="lazy" />
      <div className="card-body">
        <h3>{recipe.name}</h3>
        <p>Cuisine: {recipe.cuisine}</p>
        <p>
          Rating: {recipe.rating} ★ &middot; {recipe.prepTimeMinutes}m prep
        </p>
      </div>
    </Link>
  );
}

export default ItemCard;
