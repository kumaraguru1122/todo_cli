import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
  name: {
    type: String,
    require: true,
  },
  isCompleted: {
    type: Boolean,
    require: true,
    default: () => false,
  },
  author: {
    type: mongoose.SchemaTypes.ObjectId,
    ref: "User",
  },
});

const todoModel = new mongoose.model("Todo", todoSchema);

export default todoModel;
