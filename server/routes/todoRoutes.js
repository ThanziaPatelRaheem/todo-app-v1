import express from "express";
import {
  addTodo,
  deleteTodo,
  getAllTodos,
  saveEditTodo,
  toggleComplete,
} from "../controllers/todoControllers.js";

const router = express.Router();

router.post("/", addTodo);
router.get("/", getAllTodos);
router.delete("/:id", deleteTodo);
router.patch("/:id", toggleComplete);
router.patch("/:id/edit", saveEditTodo);
export default router;
