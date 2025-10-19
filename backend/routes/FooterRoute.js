import express from "express";
import upload from "../routes/uploadRoute.js";
import {getFooter ,addFooter ,updateFooter  } from "../Controller/FooterController.js";

const router = express.Router();

router.get("/", getFooter);
router.put("/:id", updateFooter);
router.post("/",  addFooter);

export default router;
