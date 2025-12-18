import React, { useState } from "react";
import axios from "axios";
import { useGetUserId } from "../hooks/useGetUserId";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/esm/Container";
import { toast } from "react-toastify";

export const CreateRecipe = () => {
  const userID = useGetUserId();
  const [recipe, setRecipe] = useState({
    name: "",
    ingredients: [],
    instructions: "",
    imageUrl: "",
    cookingTime: 0,
    userOwner: userID,
  });

  const navigate = useNavigate();
  const [cookies] = useCookies(["access_token"]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRecipe({ ...recipe, [name]: value });
  };
  const handleIngredientChange = (e, i) => {
    const { value } = e.target;
    const ingredients = recipe.ingredients;
    ingredients[i] = value;
    setRecipe({ ...recipe, ingredients });
  };
  const addIngredient = (e) => {
    setRecipe({ ...recipe, ingredients: [...recipe.ingredients, ""] });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `${process.env.REACT_APP_API_NAME}/recipes/home`,
        { ...recipe },

        {
          headers: { Authorization: `Bearer ${cookies.access_token}` },
        }
      );

      toast.success("Recipe added!");
      navigate("/home");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h1 className="text-center">Create Recipe</h1>
      <Container className="d-flex justify-content-center align-items-center">
        <Form onSubmit={onSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              className="placeholder-font"
              type="text"
              id="name"
              name="name"
              onChange={handleChange}
            />
          </Form.Group>

          <Button variant="primary" type="button" onClick={addIngredient}>
            Add Ingredient
          </Button>

          <Form.Group className="mb-3">
            <Form.Label>Ingredients</Form.Label>
            {recipe.ingredients.map((ingredient, i) => (
              <Form.Control
                type="text"
                key={i}
                name="ingredients"
                value={ingredient}
                onChange={(e) => handleIngredientChange(e, i)}
              />
            ))}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Instructions</Form.Label>
            <Form.Control
              as="textarea"
              type="text"
              id="instructions"
              name="instructions"
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Cooking Time (minutes)</Form.Label>
            <Form.Control
              type="number"
              id="cookingTime"
              name="cookingTime"
              onChange={handleChange}
            />
          </Form.Group>

          <Button variant="primary" type="submit">
            Submit
          </Button>
        </Form>
      </Container>
    </div>
  );
};
