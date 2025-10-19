import express from "express";
import {
  createClientText,
  getClient,
  updateClient,
} from "../Controller/ClientController.js";

const router = express.Router();

router.get("/", getClient);
router.put("/:id", updateClient);
router.post("/", createClientText);

export default router;
