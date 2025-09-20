import inquirer from "inquirer";
import mongoose from "mongoose";
import User from "./Models/UserModel.js";
import Todo from "./Models/TodoModel.js";
import Auth from "./Utils/Auth.js";
import TodoOp from "./Utils/Todo.js";

async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/todo");
    authentication();
  } catch (err) {
    console.log("error");
  }
}

connectDB();

async function authentication() {
  try {
    let auth_user = await Auth();

    if (auth_user) {
      await TodoOp(auth_user);
    }
  } catch (err) {
    console.log(err);
  }
}
