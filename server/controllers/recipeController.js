import { RecipeModel } from "../models/Recipes.js";
import { UserModel } from "../models/Users.js";

// get all recipes

export const getAll = async (req, res) => {
  try {
    const resp = await RecipeModel.find({});
    res.json(resp);
  } catch (error) {
    console.error(error);
    res.json(error);
  }
};

// create new recipe
export const createRecipe = async (req, res) => {
  const recipe = new RecipeModel(req.body);
  try {
    const resp = await recipe.save();
    res.json(resp);
  } catch (error) {
    console.error(error);
    res.json(error);
  }
};

// update a recipe
export const updateRecipe = async (req, res) => {
  const { recipeID } = req.params;
  const updatedData = req.body;
  try {
    const updatedRecipe = await RecipeModel.findByIdAndUpdate(
      recipeID,
      updatedData,
      { new: true }
    );
    if (!updatedRecipe) {
      return res.status(404).json({ message: "not found" });
    }
    res.json({
      message: "updated",
      recipe: updatedRecipe,
    });
  } catch (error) {
    console.error("error", error);
    res.status(500).json({ message: "error updating", error });
  }
};

// add a recipe to a users saved recipes page
export const addRecipeToUser = async (req, res) => {
  try {
    const recipe = await RecipeModel.findById(req.body.recipeID);
    const user = await UserModel.findById(req.body.userID);
    user.savedRecipes.push(recipe);
    await user.save();

    res.json({ savedRecipes: user.savedRecipes });
  } catch (error) {
    console.error(error);
    res.json(error);
  }
};

export const getOneRecipe = async (req, res) => {
  try {
    const { recipeID } = req.params;
    const recipe = await RecipeModel.findById(recipeID);
    if (!recipe) return res.status(404).json({ message: "not found" });
    res.json(recipe);
  } catch (error) {
    res.status(500).json({ message: "error fetching recipe", error });
  }
};

// get the ids of the saved recipes for a user because the user model has just the ids of the recipe
export const userSavedRecipesIds = async (req, res) => {
  try {
    const user = await UserModel.findById(req.params.userID);
    res.json({ savedRecipes: user?.savedRecipes });
  } catch (error) {
    console.error(error);
    res.json(error);
  }
};

//  gets the saved recipes information from the particular recipe id for a user
export const userSavedRecipes = async (req, res) => {
  try {
    const user = await UserModel.findById(req.params.userID);
    const savedRecipes = await RecipeModel.find({
      _id: { $in: user.savedRecipes },
    });
    res.json({ savedRecipes });
  } catch (error) {
    console.error(error);
    res.json(error);
  }
};
