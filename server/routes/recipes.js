import express from "express";

import { verifyToken } from "../controllers/userController.js";

import {
  addRecipeToUser,
  createRecipe,
  getAll,
  getOneRecipe,
  updateRecipe,
  userSavedRecipes,
  userSavedRecipesIds,
} from "../controllers/recipeController.js";

const router = express.Router();

router.get("/home", getAll);
router.get("/:recipeID", getOneRecipe);
router.post("/home", verifyToken, createRecipe);
router.put("/update/:recipeID", verifyToken, updateRecipe);
router.put("/home", verifyToken, addRecipeToUser);
router.get("/saved-recipe/ids/:userID", userSavedRecipesIds); //gets the ids of the saved recipes for a user
router.get("/saved-recipes/:userID", userSavedRecipes); //gets the recipe information for a particular recipeID

export { router as recipesRouter };
