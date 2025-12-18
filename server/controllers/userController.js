import dotenv from "dotenv";
dotenv.config();
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { UserModel } from "../models/Users.js";

// register new user
export const register = async (req, res) => {
  const { username, password } = req.body;
  const user = await UserModel.findOne({ username });
  if (user) {
    return res.json({ message: "user exists" });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new UserModel({ username, password: hashedPassword });
  await newUser.save();

  res.json({ message: "Got it new user" });
};

// login
export const login = async (req, res) => {
  const { username, password } = req.body;

  console.log("LOGIN ATTEMPT:", username);
  const user = await UserModel.findOne({ username });
  if (!user) {
    return res.status(400).json({ message: "user doesn't exist" });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(400).json({ message: "username or password incorrect" });
  }
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.json({
    token,
    userID: user._id,
    username: user.username,
    message: "you're in",
  });
};

export const getOne = async (req, res) => {
  const { id } = req.params;
  const user = await UserModel.findById(id);
  return res.json(user);
};

export const deleteRecipe = async (req, res) => {
  const { userID, recipeID } = req.params;
  try {
    const user = await UserModel.findByIdAndUpdate(userID, {
      $pull: { savedRecipes: recipeID },
    });
    res.status(200).json({ message: "deleted" });
  } catch (error) {
    console.error(error);
  }
};

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "Missing token" });
  const token = authHeader.split(" ")[1];
  if (token) {
    jwt.verify(token, process.env.JWT_SECRET, (err) => {
      if (err) {
        console.error("JWT error:", err?.message);
        return res.sendStatus(403);
      }

      next();
    });
  } else {
    res.sendStatus(401);
  }
};
