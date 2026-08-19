import TodoItem from '../models/todoItem.js';

export const postTodo = async (req, res) => {
    console.log(req.body);
    const { task, date } = req.body;

    try {
        const todoItem = new TodoItem({ task, date });
        const item = await todoItem.save();
        res.status(201).json({message: "Todo Item created", item});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const getTodos = async (req, res) => {
    try {
        const todoItems = await TodoItem.find();
        res.json(todoItems);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const toggleCompleteTodo = async (req, res) => {
    const todoId = req.params.id;

    try {
        const todo = await TodoItem.findById(todoId);
        todo.completed = !todo.completed;
        todo.save();

        res.json({ message: "Todo item updated", todo });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const deleteTodo = async (req, res) => {
    const todoId = req.params.id;

    try {
        const response = await TodoItem.findByIdAndDelete(todoId);
        res.json({ message: "Todo item deleted", response });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}