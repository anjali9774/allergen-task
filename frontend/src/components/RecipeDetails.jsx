import { useEffect, useState } from "react";
import { fetchAllergen } from "../services/api";

export default function RecipeDetails({ recipe }) {
  const [allergenMap, setAllergenMap] = useState({});
  const [unrecognized, setUnrecognized] = useState([]);

  useEffect(() => {
    if (!recipe || !recipe.ingredients) return;

    setAllergenMap({});
    setUnrecognized([]);

    recipe.ingredients.forEach(async (ingredient) => {
      const res = await fetchAllergen(ingredient);

      if (res.data?.success) {
        setAllergenMap((prev) => ({
          ...prev,
          [ingredient]: res.data.allergens || [],
        }));
      } else {
        setUnrecognized((prev) => [...prev, ingredient]);
      }
    });
  }, [recipe]);

 if (!recipe) {
  return (
    <p style={{ color: "#777", fontSize: "16px" }}>
      Upload an Excel file and select a recipe to view allergen details.
    </p>
  );
}


  const ingredients = recipe.ingredients || [];
  const allAllergens = [...new Set(Object.values(allergenMap).flat())];

  return (
    <div>
      <h2>Recipe: {recipe.recipeName}</h2>

      <div className="section">
        <h4>Ingredients</h4>
        <ul>
          {ingredients.length
            ? ingredients.map((ing, i) => <li key={i}>{ing}</li>)
            : <li>None</li>}
        </ul>
      </div>

      <div className="section">
        <h4>Allergens</h4>
        <ul>
          {allAllergens.length
            ? allAllergens.map((a, i) => <li key={i}>{a}</li>)
            : <li>None</li>}
        </ul>
      </div>

      <div className="section">
        <h4>Unrecognized Ingredients</h4>
        <ul>
          {unrecognized.length
            ? unrecognized.map((u, i) => <li key={i}>{u}</li>)
            : <li>None</li>}
        </ul>
      </div>

      <div className="section">
        <h4>Warnings</h4>
        <ul>
          {Object.entries(allergenMap).flatMap(([ing, allergens]) =>
            allergens.map((a, i) => (
              <li key={ing + i} className="warning">
                {ing} contains <b>{a}</b>, which is a common allergen.
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
