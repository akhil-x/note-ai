require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env"),
});

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const readline = require("readline");

const User = require("../src/models/User");

const prompt = (question) =>
  new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });

const promptHidden = (question) =>
  new Promise((resolve, reject) => {
    const stdin = process.stdin;

    if (!stdin.isTTY || typeof stdin.setRawMode !== "function") {
      reject(new Error("Hidden password input requires a terminal."));
      return;
    }

    readline.emitKeypressEvents(stdin);

    process.stdout.write(question);

    let password = "";

    const onKeypress = (character, key) => {
      if (key.ctrl && key.name === "c") {
        cleanup();
        reject(new Error("Operation cancelled."));
        return;
      }

      if (key.name === "return" || key.name === "enter") {
        cleanup();
        process.stdout.write("\n");
        resolve(password);
        return;
      }

      if (key.name === "backspace") {
        password = password.slice(0, -1);
        return;
      }

      if (
        character &&
        !key.ctrl &&
        !key.meta &&
        character.length === 1
      ) {
        password += character;
      }
    };

    const cleanup = () => {
      stdin.removeListener("keypress", onKeypress);
      stdin.setRawMode(false);
      stdin.pause();
    };

    stdin.setRawMode(true);
    stdin.resume();
    stdin.on("keypress", onKeypress);
  });

async function createAdmin() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured in backend/.env.");
  }

  await mongoose.connect(process.env.MONGODB_URI);

  console.log("\nConnected to MongoDB.");

  const existingAdmin = await User.exists({ role: "admin" });

  if (existingAdmin) {
    throw new Error(
      "An administrator already exists. Bootstrap operation refused."
    );
  }

  const name = await prompt("Administrator name: ");
  const email = (await prompt("Administrator email: ")).toLowerCase();
  const password = await promptHidden("Administrator password (hidden): ");
  const confirmPassword = await promptHidden("Confirm password (hidden): ");

  if (name.length < 2 || name.length > 100) {
    throw new Error("Name must contain between 2 and 100 characters.");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    throw new Error("Please enter a valid email address.");
  }

  if (password.length < 12) {
    throw new Error("Password must contain at least 12 characters.");
  }

  if (password !== confirmPassword) {
    throw new Error("Passwords do not match.");
  }

  const existingUser = await User.findOne({ email }).select("_id");

  if (existingUser) {
    throw new Error(
      "An account with this email already exists. No changes were made."
    );
  }

  const passwordHash = await bcrypt.hash(password, 12);

  await User.create({
    name,
    email,
    passwordHash,
    role: "admin",
    status: "active",
  });

  console.log("\nAdministrator account created successfully.");
  console.log("Role: admin");
  console.log("Status: active");
  console.log("The password was not displayed or stored in this script.");
}

createAdmin()
  .catch((error) => {
    console.error("\nAdministrator provisioning failed:");
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  });
