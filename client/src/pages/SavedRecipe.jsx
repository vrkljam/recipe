import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useGetUserId } from "../hooks/useGetUserId";
import axios from "axios";

export const SavedRecipe = () => {
  const [savedRecipes, setSavedRecipes] = useState([]);
  const [openIngredients, setOpenIngredients] = useState({});
  const userId = useGetUserId();
  const [showModal, setShowModal] = useState(false);
  const [recipeToDelete, setRecipeToDelete] = useState(null);

  useEffect(() => {
    const fetchSavedRecipe = async () => {
      try {
        const resp = await axios.get(
          `${process.env.REACT_APP_API_NAME}/recipes/saved-recipes/${userId}`
        );
        setSavedRecipes(resp.data.savedRecipes);
        setOpenIngredients({});
      } catch (error) {
        console.error(error);
      }
    };
    fetchSavedRecipe();
  }, []);

  const deleteRecipe = async (recipeID) => {
    try {
      const resp = await axios.delete(
        `${process.env.REACT_APP_API_NAME}/auth/${userId}/delete-recipe/${recipeID}`
      );
      setSavedRecipes((prev) =>
        prev.filter((recipe) => recipe._id !== recipeID)
      );
    } catch (error) {
      console.error(error);
    }
  };

  const toggleIngredients = (recipeID) => {
    setOpenIngredients((prev) => ({
      ...prev,
      [recipeID]: !prev[recipeID],
    }));
  };

  const modalOverlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  };

  const modalStyle = {
    background: "#fff",
    padding: "20px",
    borderRadius: "8px",
    width: "300px",
    textAlign: "center",
  };
  return (
    <div>
      <h1>Saved Recipes</h1>
      <ul>
        {savedRecipes && savedRecipes.length > 0 ? (
          savedRecipes.map((recipe) => (
            <li
              className="border border-success border-3 m-3 p-2 rounded-4 list-unstyled"
              key={recipe._id}
            >
              <div>
                <Link to={`/${recipe._id}`}>{recipe.name}</Link>
              </div>

              <button
                className="p-2 rounded"
                onClick={() => toggleIngredients(recipe._id)}
              >
                {openIngredients[recipe._id]
                  ? "Hide Ingredients"
                  : "Show Ingredients"}
              </button>
              {openIngredients[recipe._id] && (
                <ul>
                  {recipe.ingredients && recipe.ingredients.length > 0 ? (
                    recipe.ingredients.map((ing, idx) => (
                      <li key={idx}>{ing}</li>
                    ))
                  ) : (
                    <li>No ingredients listed</li>
                  )}
                </ul>
              )}
              <div>
                <p>{recipe.instructions}</p>
              </div>
              {recipe.imageUrl ? (
                <img
                  src={recipe.imageUrl}
                  alt={recipe.name || "Recipe image"}
                />
              ) : null}
              <p>Cooking Time: {recipe.cookingTime} mins</p>

              <button
                className="p-2 rounded"
                onClick={() => {
                  setRecipeToDelete(recipe._id);
                  setShowModal(true);
                }}
              >
                Remove from Saved List
              </button>
            </li>
          ))
        ) : (
          <p>No saved recipes</p>
        )}
      </ul>
      {/* Modal */}
      {showModal && (
        <div style={modalOverlayStyle}>
          <div style={modalStyle}>
            <h3>confirm deletion</h3>
            <p>are you sure?</p>
            <button
              onClick={() => {
                deleteRecipe(recipeToDelete);
                setShowModal(false);
              }}
              style={{ marginRight: "10px" }}
            >
              yes, delete it
            </button>
            <button onClick={() => setShowModal(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};
