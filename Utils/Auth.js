import inquirer from "inquirer";
import mongoose from "mongoose";
import userModel from "../Models/UserModel.js";

const auth = [
  {
    type: "list",
    name: "auth_type",
    message: "Todo..",
    choices: ["Log In", "Sign Up"],
  },
  {
    type: "input",
    name: "name",
    message: "Enter your name:",
    when: (auth) => auth.auth_type === "Sign Up",
  },
  {
    type: "input",
    name: "email",
    message: "Enter your email:",
  },
  {
    type: "password",
    name: "password",
    message: "Enter your password:",
  },
];

async function Auth() {
  let is_authenticated = false;
  let auth_user;
  try {
    let authentication = await inquirer.prompt(auth);

    while (is_authenticated == false) {
      if (authentication.auth_type === "Sign Up") {
        const newUser = new userModel({
          name: authentication.name,
          email: authentication.email,
          password: authentication.password,
        });
        await newUser.save();
        auth_user = newUser;
        is_authenticated = true;
        console.log("Account created sucessfully..");
      } else {
        const user = await userModel.findOne({ email: authentication.email });

        if (user !== null && user.password === authentication.password) {
          auth_user = user;
          is_authenticated = true;
          console.log("Hello,", auth_user.name);
        } else {
          console.log("password / email is not correct");
          authentication = await inquirer.prompt(auth);
        }
      }
      console.log("------------------------------");
    }
    return auth_user;
  } catch (err) {
    console.log("error happened");
    return false;
  }
}

export default Auth;
