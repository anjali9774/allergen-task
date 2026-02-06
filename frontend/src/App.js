import { useState } from "react";
import Upload from "./components/Upload";
import RecipeList from "./components/RecipeList";
import RecipeDetails from "./components/RecipeDetails";
import "./App.css";

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [selected, setSelected] = useState(null);

  return (
    <div className="app">
      <div className="sidebar">
        <h3>Upload Recipes</h3>
        <Upload setRecipes={setRecipes} setSelected={setSelected} />

        <h3 style={{ marginTop: "20px" }}>Recipes</h3>
        <RecipeList
          recipes={recipes}
          selected={selected}
          setSelected={setSelected}
        />
      </div>

      <div className="content">
        <RecipeDetails recipe={selected} />
      </div>
    </div>
  );
}
