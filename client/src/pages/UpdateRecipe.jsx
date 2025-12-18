import React, { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import { useNavigate, useParams } from "react-router-dom";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/esm/Container";
import axios from "axios";
import { toast } from "react-toastify";

const UpdateRecipe = () => {
  const { id } = useParams();

  const [cookies] = useCookies(["access_token"]);
  const navigate = useNavigate();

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRecipe({ ...recipe, [name]: value });
  };

  const handleIngredientChange = (e, i) => {
    const newIngredients = [...recipe.ingredients];
    newIngredients[i] = e.target.value;
    setRecipe({ ...recipe, ingredients: newIngredients });
  };

  const addIngredient = () => {
    if (recipe.ingredients.at(-1) === "") return;
    setRecipe({ ...recipe, ingredients: [...recipe.ingredients, ""] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `${process.env.REACT_APP_API_NAME}/recipes/update/${id}`,
        recipe,
        {
          headers: {
            Authorization: `Bearer ${cookies.access_token}`,
          },
        }
      );
      toast.success("Recipe updated");
      navigate("/home");
    } catch (error) {
      console.error("error updating", error);
    }
  };

  return (
    <div>
      <h1 className="text-center">Update Recipe</h1>
      <Container className="d-flex justify-content-center align-items-center">
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              id="name"
              name="name"
              value={recipe.name}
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
              value={recipe.instructions}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Cooking Time (minutes)</Form.Label>
            <Form.Control
              type="number"
              id="cookingTime"
              name="cookingTime"
              value={recipe.cookingTime}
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

export default UpdateRecipe;
