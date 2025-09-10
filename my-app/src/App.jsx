import React from "react";
import Recipe from "./Recipe.jsx";
import "./App.css";
import AllData from "./RecipeData.js";

export default function App() {
  const AllDatas = AllData.map((EachData) => (
    <Recipe
      key={EachData.id}   // ✅ unique key
      img={EachData.img}
      title={EachData.title}
      ingredients={EachData.ingredients}  // ✅ plural
      instructions={EachData.instructions}
    />
  ));

  return <>{AllDatas}</>;
}
