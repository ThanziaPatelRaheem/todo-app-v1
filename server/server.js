import express from "express";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import todoRoutes from "./routes/todoRoutes.js";
import cors from "cors";

dotenv.config();
const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/v1/todos", todoRoutes);
app.get("/", (req, res) => {
  res.send("Backend is running, todoAppThree");
});

connectDB();
app.listen(PORT, () => {
  console.log(`Server is running at ${PORT}`);
});
