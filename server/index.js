import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import generateRoute from "./generate.js";

dotenv.config();

const app = express();
app.use(cors());
app.use("/generate", generateRoute);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
