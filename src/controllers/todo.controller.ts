import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { todos } from "../models/todo.model";

export const getAllTodos = (req: Request, res: Response) => {
  const userTodos = todos.filter((t) => t.userId === req.user.id);
  res.json(userTodos);
};

export const createTodo = (req: Request, res: Response) => {
  const { title } = req.body;
  const todo = {
    id: uuidv4(),
    title,
    completed: false,
    userId: req.user.id,
  };
  todos.push(todo);
  res.status(201).json(todo);
};

export const updateTodo = (req: Request, res: Response) => {
  const { id } = req.params;
  const todo = todos.find((t) => t.id === id && t.userId === req.user.id);
  if (!todo) {
    res.status(404).json({ message: "Todo tapılmadı" });
    return;
  }
  todo.title = req.body.title ?? todo.title;
  todo.completed = req.body.completed ?? todo.completed;
  res.json(todo);
};

export const deleteTodo = (req: Request, res: Response) => {
  const { id } = req.params;
  const index = todos.findIndex((t) => t.id === id && t.userId === req.user.id);
  if (index === -1) {
    res.status(404).json({ message: "Todo tapılmadı" });
    return;
  }
  todos.splice(index, 1);
  res.json({ message: "Todo silindi" });
};