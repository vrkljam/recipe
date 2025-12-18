import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import axios from "axios";

const ViewRecipe = () => {
  const { id } = useParams();

  const [recipe, setRecipe] = useState({
    name: "",
    ingredients: [],
    instructions: "",
    cookingTime: 0,
  });

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const resp = await axios.get(
          `${process.env.REACT_APP_API_NAME}/recipes/${id}`
        );
        setRecipe(resp.data);
      } catch (error) {
        console.error(error);
      }
    };
    if (id) fetchRecipe();
  }, [id]);
  return (
    <>
      <div className="container my-4 ">
        <h1 className="text-center mb-4">{recipe.name}</h1>
        <div className="bg-light rounded shadow mt-4 ">
          <h3 className="p-2">Ingredients</h3>
          <ul className="list-group">
            {recipe.ingredients.map((ing, i) => (
              <li key={i} className="list-group-item">
                {ing}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-light rounded shadow mt-4 ">
          <h3 className="p-2">Instructions</h3>
          <p className="p-2">{recipe.instructions}</p>
        </div>
        <div className="col-md-6 bg-light rounded shadow mt-4 ">
          <h5 className="p-2">Cooking time: {recipe.cookingTime} in minutes</h5>
        </div>
      </div>
      <div>
        <Link to={"/saved-recipe"}>
          <button className="p-2 rounded">To Saved Recipes</button>
        </Link>
        <Link to={"/home"}>
          <button className="p-2 rounded">Back to All Recipes</button>
        </Link>
      </div>
    </>
  );
};

export default ViewRecipe;
