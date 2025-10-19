import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import homeRoutes from "./routes/HomeRoute.js";
import path from "path";
import { fileURLToPath } from "url";
import uploadRoute from "./routes/uploadRoute.js";
import aboutRoute from "./routes/AboutRoute.js";
import serviceRoute from "./routes/ServiceRoute.js";
import productRoute from "./routes/ProductRoute.js";
import clientRoute from "./routes/ClientRoute.js";
import logoRoute from "./routes/LogoRoute.js";
import footerRoute from "./routes/FooterRoute.js";
import userRoute from "./routes/UserRoute.js";
dotenv.config();

const app = express();
const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);
// Middleware
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api", authRoutes);
app.use("/api/home", homeRoutes);
app.use("/uploads", express.static(path.join(dirname, "uploads")));
app.use("/api/uploads", uploadRoute);
app.use("/api/about", aboutRoute);
app.use("/api/services", serviceRoute);
app.use("/api/product", productRoute);
app.use("/api/client-text", clientRoute);
app.use("/api/client-logo", logoRoute);
app.use("/api/footer", footerRoute);
app.use("/api/users", userRoute);

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI || process.env.DOCKER_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on port ${process.env.PORT || 5000}`);
    });
  })
  .catch((err) => console.error(err));
