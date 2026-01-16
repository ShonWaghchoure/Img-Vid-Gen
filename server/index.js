import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import generateRoute from "./generate.js";

dotenv.config();

const app = express();

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type');
  next();
});

app.use(cors());
app.use("/generate", generateRoute);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
