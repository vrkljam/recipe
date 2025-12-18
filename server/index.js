import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { userRouter } from "./routes/users.js";
import { recipesRouter } from "./routes/recipes.js";

const app = express();

app.use(
  cors({
    origin: process.env.ORIGIN,
    credentials: true,
  })
);

app.use(express.json());
app.use("/auth", userRouter);
app.use("/recipes", recipesRouter);

const PORT = process.env.PORT;

mongoose.connect(process.env.MONGO_URI).then((instance) =>
  console.log(`
    connect to ${instance.connections[0].name}`)
);

app.listen(PORT, () => {
  console.log(`port is ${PORT}`);
});
