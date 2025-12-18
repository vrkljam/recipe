import React, { useEffect, useState } from "react";
import axios from "axios";
import { useGetUserId } from "../hooks/useGetUserId";
import { useCookies } from "react-cookie";
import Card from "react-bootstrap/Card";
import { toast } from "react-toastify";

export const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [savedRecipes, setSavedRecipes] = useState([]);
  const userID = useGetUserId();
  const [cookies] = useCookies(["access_token", "username"]);
  const username = localStorage.getItem("username");

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const resp = await axios.get(
          `${process.env.REACT_APP_API_NAME}/recipes/home`
        );
        setRecipes(resp.data);
      } catch (error) {
        console.error(error);
      }
    };

    const fetchSavedRecipe = async () => {
      try {
        const resp = await axios.get(
          `${process.env.REACT_APP_API_NAME}/recipes/saved-recipe/ids/${userID}`
        );
        setSavedRecipes(resp.data.savedRecipes);
      } catch (error) {
        console.error(error);
      }
    };

    fetchRecipe();
    if (cookies.access_token) fetchSavedRecipe();
  }, []);

  const saveRecipe = async (recipeID) => {
    try {
      const resp = await axios.put(
        `${process.env.REACT_APP_API_NAME}/recipes/home`,
        {
          recipeID,
          userID,
        },
        {
          headers: { Authorization: `Bearer ${cookies.access_token}` },
        }
      );
      setSavedRecipes(resp.data.savedRecipes);
      toast.success("Saved to your profile");
    } catch (error) {
      console.error(error);
    }
  };
  const isRecipeSaved = (recipeID) => {
    if (!savedRecipes) return false;
    return savedRecipes.includes(recipeID);
  };

  return (
    <div className="container mt-5 ">
      <h1>Welcome: {username}</h1>
      <h2 className="text-center mb-4">All Recipes to choose from: </h2>

      <div className="row justify-content-center  ">
        {recipes.map((recipe) => (
          <div
            key={recipe._id}
            className="col-lg-4 mb-4 d-flex justify-content-center "
          >
            <Card
              style={{ width: "18rem" }}
              className="border border-primary border-5 rounded-5 shadow-lg m-3 "
            >
              <Card.Body className="card-color rounded-5">
                <Card.Title>{recipe.name}</Card.Title>
                <Card.Link
                  href={`/recipes/${recipe._id}/update`}
                  className="recipe-name"
                >
                  Update
                </Card.Link>

                <Card.Link href={`/${recipe._id}`} className="recipe-name">
                  View
                </Card.Link>

                <div className="border rounded mb-2 p-2">
                  <Card.Subtitle className="mb-2 text-muted pt-3">
                    Ingredients
                  </Card.Subtitle>

                  <Card.Text className="pb-2">
                    {recipe.ingredients.map((ing, i) => (
                      <li key={i}>{ing}</li>
                    ))}
                  </Card.Text>
                </div>
                <div className="border rounded mb-2 p-2">
                  <Card.Subtitle className="mb-2 text-muted ">
                    Instructions
                  </Card.Subtitle>
                  <Card.Text>{recipe.instructions} ...</Card.Text>
                </div>
                <Card.Text>
                  cooking time: {recipe.cookingTime} in minutes
                </Card.Text>
                <Card.Link
                  onClick={() => saveRecipe(recipe._id)}
                  disabled={isRecipeSaved(recipe._id)}
                >
                  {isRecipeSaved(recipe._id) ? "Saved" : "Save"}
                </Card.Link>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};
