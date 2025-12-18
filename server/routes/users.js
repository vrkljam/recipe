import express from "express";
import {
  register,
  login,
  getOne,
  deleteRecipe,
} from "../controllers/userController.js";
const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/testuser/:id", getOne);
router.delete("/:userID/delete-recipe/:recipeID", deleteRecipe);

export { router as userRouter };
