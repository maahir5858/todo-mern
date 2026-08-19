import express from 'express';
import { postTodo, getTodos, toggleCompleteTodo, deleteTodo } from '../controllers/todoItemController.js'

const todoRouter = express.Router();

todoRouter.get("/", getTodos);
// todoRouter.get("/:todoItem", getTodoitem);
todoRouter.post("/", postTodo);
todoRouter.patch("/toggle/:id", toggleCompleteTodo);
todoRouter.delete("/delete/:id", deleteTodo);

export default todoRouter;