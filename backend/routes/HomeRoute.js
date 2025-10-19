import express from "express";
import { getHomeContent, updateHomeContent } from "../Controller/HomeController.js";

const router = express.Router();

router.get("/", getHomeContent);
router.post("/", updateHomeContent);

export default router;
