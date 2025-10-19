import express from "express";
import {
  getServices,
  addService,
  updateService,
  deleteService,
  getServiceBySlug,
} from "../Controller/ServiceController.js";

const router = express.Router();

// ✅ CRUD routes
router.get("/", getServices);         // Get all services
router.post("/", addService);         // Add new service
router.put("/:id", updateService);    // Update service by ID
router.delete("/:id", deleteService); // Delete service by ID
router.get("/slug/:slug", getServiceBySlug);

export default router;
