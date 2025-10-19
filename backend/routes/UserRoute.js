import express from "express";
import {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  loginAdmin,
  forgetpassword,
  resetpassword,
} from "../Controller/UserController.js";

const router = express.Router();
router.post("/login", loginAdmin);
router.post("/", createUser);
router.post("/forgot-password", forgetpassword);
router.post("/reset-password/:token", resetpassword);
router.get("/", getUsers);
router.get("/:id", getUserById);
router.put("/:id", updateUser);

export default router;
