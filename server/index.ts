import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import {
  handleGetUniversityData,
  handleUpdateProfile,
  handleAddCourse,
  handleDeleteCourse,
  handleAddSchedule,
  handleDeleteSchedule,
  handleAddExam,
  handleDeleteExam,
  handleUpdateRoutineImage
} from "./routes/university";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);
  app.get("/api/university-data", handleGetUniversityData);
  app.post("/api/profile/update", handleUpdateProfile);

  // Courses
  app.post("/api/courses", handleAddCourse);
  app.delete("/api/courses/:id", handleDeleteCourse);

  // Schedule
  app.post("/api/schedule", handleAddSchedule);
  app.delete("/api/schedule/:id", handleDeleteSchedule);

  // Exams
  app.post("/api/exams", handleAddExam);
  app.delete("/api/exams/:id", handleDeleteExam);

  // Routine Image
  app.post("/api/routine-image", handleUpdateRoutineImage);

  return app;
}
