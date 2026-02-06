export default function RecipeList({ recipes, selected, setSelected }) {
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {recipes.length === 0 && (
        <li style={{ color: "#777" }}>No recipes loaded</li>
      )}

      {recipes.map((r, i) => (
        <li
          key={i}
          className={`recipe-item ${
            selected?.recipeName === r.recipeName ? "active" : ""
          }`}
          onClick={() => setSelected(r)}
        >
          {r.recipeName}
          <span style={{ float: "right", color: "#888" }}>
            {r.ingredients.length}
          </span>
        </li>
      ))}
    </ul>
  );
}
