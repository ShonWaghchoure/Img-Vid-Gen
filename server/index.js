import express from "express";
import cors from "cors";
import generateRoute from "./generate.js";

const app = express();
app.use(cors());
app.use("/generate", generateRoute);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

