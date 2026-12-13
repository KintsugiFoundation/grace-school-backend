
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

import connectDB from "./configs/db.js";
import userRoutes from "./routes/user.route.js";
import errorHanding from "./middlewares/errorHandler.js";
import eventRoute from "./routes/events.route.js";
import categoryRoute from "./routes/category.route.js";
import folderRoute from "./routes/folder.route.js";
import galleryRoute from "./routes/gallery.route.js";
import contactRoute from "./routes/contact.route.js";
import newsRoute from "./routes/news.route.js";
import schoolRoute from "./routes/school.route.js";
import staffRoute from "./routes/staff.route.js";
import videoRoute from "./routes/video.route.js";

dotenv.config();

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = process.env.PORT || 3001;

const corsOptions = {
  credentials: true,
  origin: process.env.URL || "*",
};

// Connect to MongoDB.
connectDB();

// Middlewares.
app.use(express.json());
app.use(cors(corsOptions));
app.use(cookieParser());

// Static files.
app.use("/", express.static(join(__dirname, "public")));

const uploadsDirectory = join(__dirname, "../uploads");
app.use("/uploads", express.static(uploadsDirectory));

// API routes.
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/event", eventRoute);
app.use("/api/contact", contactRoute);
app.use("/api/v1/category", categoryRoute);
app.use("/api/v1/folder", folderRoute);
app.use("/api/v1/gallery", galleryRoute);
app.use("/api/news", newsRoute);
app.use("/api/v1/news", newsRoute);
app.use("/api/staff", staffRoute); 
app.use("/api/v1/staff", staffRoute);
app.use("/api/school", schoolRoute);
app.use("/api/video", videoRoute);     // dashboard
app.use("/api/v1/video", videoRoute) // public site

// Error handling.
app.use(errorHanding);

// Database connection test.
app.get("/", (req, res) => {
  res.send("Connected to MongoDB database: graceschool");
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});