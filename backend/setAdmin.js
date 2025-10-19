import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "./models/User.js";
import connectDB from "./ConnDB.js"; // your connection file

dotenv.config();

const createAdmin = async () => {
  try {
    await connectDB(); // ✅ Ensure DB is connected

    const exists = await User.findOne({ username: "admin" });
    if (exists) {
      console.log("Admin already exists");
      process.exit(0);
    }

    const hashed = await bcrypt.hash("123", 10);
    await User.create({
      username: "admin",
      email: "123@gmail.com",
      password: hashed,
      role: "admin",
    });

    console.log("Admin user created successfully!");
    process.exit(0);
  } catch (err) {
    console.error("Error creating admin:", err.message);
    process.exit(1);
  }
};

createAdmin();
