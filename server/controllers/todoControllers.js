import express from "express";
import Todo from "../models/Todo.js";
import e from "express";

export const addTodo = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({
        message: "Todo text is required",
      });
    }
    const newTodo = await Todo.create({
      text,
    });
    // console.log(newTodo);

    res.status(200).json(newTodo);
  } catch (error) {
    res.status(500).json({
      message: "Server error.Could not add todo",
    });
    console.log(error);
  }
};

export const getAllTodos = async (req, res) => {
  try {
    const allTodos = await Todo.find();

    res.status(200).json(allTodos);
  } catch (error) {
    console.log(error);
  }
};

export const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;

    const removeTodo = await Todo.findByIdAndDelete(id);

    res.status(200).json({
      message: "Item deleted successfully!",
    });
  } catch (error) {
    console.log(error);
  }
};

export const toggleComplete = async (req, res) => {
  try {
    const { id } = req.params;

    const todo = await Todo.findById(id);
    // console.log(todo);

    todo.completed = !todo.completed;

    const saveToogleTodo = await todo.save();

    res.status(200).json(saveToogleTodo);
  } catch (error) {
    console.log(error);
  }
};

export const saveEditTodo = async (req, res) => {
  try {
    const { text } = req.body;
    const { id } = req.params;

    const editedTodo = await Todo.findByIdAndUpdate(
      id,
      { text },
      { returnDocument: "after" },
    );
    res.status(200).json(editedTodo);
  } catch (error) {
    console.log(error);
  }
};
