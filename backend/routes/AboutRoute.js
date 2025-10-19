import express from "express";
import { getAboutContent, updateAboutContent } from "../Controller/AboutController.js";

const router = express.Router();

router.get("/", getAboutContent);
router.post("/", updateAboutContent);

export default router;
