import mongoose from "mongoose";

const todoItemSchema = mongoose.Schema(
  {
    task: {
      type: String,
      required: true,
    },
    date: String,
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true
  }
);

const TodoItem = mongoose.model("TodoItem", todoItemSchema);
export default TodoItem;
