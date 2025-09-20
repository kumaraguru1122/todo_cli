import inquirer from "inquirer";
import mongoose from "mongoose";
import userModel from "../Models/UserModel.js";
import todoModel from "../Models/TodoModel.js";
const todo = [
  {
    type: "list",
    name: "todo_operation",
    message: "What do you want to do?",
    choices: ["Show", "Create", "Update", "Delete", "Quit"],
  },
  {
    type: "input",
    name: "t_name",
    message: "Enter your task:",
    when: (todo) => todo.todo_operation === "Create",
  },
];

async function selectTask(auth_user) {
  const tasks = await todoModel.find({ author: auth_user._id });

  if (tasks.length === 0) {
    console.log("No tasks found to update");
    return null;
  }

  console.table(
    tasks.map((task, index) => ({
      Index: index,
      Task: task.name,
      Completed: task.isCompleted,
    }))
  );

  const { selectedIndex } = await inquirer.prompt([
    {
      type: "number",
      name: "selectedIndex",
      message: "Enter the Index of the task:",
      validate: (input) =>
        input >= 0 && input < tasks.length ? true : "Invalid index number",
    },
  ]);

  return tasks[selectedIndex];
}

async function TodoOp(auth_user) {
  let todo_op = await inquirer.prompt(todo);

  let todo_operation = todo_op.todo_operation;
  let notquit = true;

  while (notquit) {
    switch (todo_operation) {
      case "Create":
        const newTodo = new todoModel({
          name: todo_op.t_name,
          author: auth_user._id,
        });

        await newTodo.save();
        console.log("Task created sucessfully..");
        break;

      case "Show":
        let all_task = await todoModel.find({ author: auth_user._id });
        console.table(
          all_task.map((task) => ({
            Task: task.name,
            Completed: task.isCompleted,
          }))
        );
        break;

      case "Update":
        const taskToUpdate = await selectTask(auth_user);

        const { new_name, new_status } = await inquirer.prompt([
          {
            type: "input",
            name: "new_name",
            message: "Enter task name:",
            default: taskToUpdate.name,
          },
          {
            type: "confirm",
            name: "new_status",
            message: "Is the task completed?",
            default: taskToUpdate.isCompleted,
          },
        ]);

        await todoModel.findByIdAndUpdate(
          taskToUpdate._id,
          { name: new_name, isCompleted: new_status },
          { new: true, runValidators: true }
        );

        console.log("task updated successfully..");

        break;

      case "Delete":
        const taskToDelete = await selectTask(auth_user);

        if (!taskToDelete) break;

        const { confirmDelete } = await inquirer.prompt([
          {
            type: "confirm",
            name: "confirmDelete",
            message: `Are you sure want to delete ${taskToDelete.name}`,
            default: false,
          },
        ]);

        if (confirmDelete) {
          await todoModel.findByIdAndDelete(taskToDelete._id);
        }

        console.log("task deleted successfully..");
        break;

      case "Quit":
        console.log("bye dude..");
        process.exit(0)
        return;
      default:
        break;
    }

    todo_op = await inquirer.prompt(todo);
    todo_operation = todo_op.todo_operation;
  }
}

export default TodoOp;
