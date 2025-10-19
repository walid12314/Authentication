import express from "express";
import {
  createLogo,
  getLogos,
  deleteLogo,
} from "../Controller/LogoController.js";

const router = express.Router();

router.post("/", createLogo);
router.get("/", getLogos);
router.delete("/:id", deleteLogo);


export default router;
