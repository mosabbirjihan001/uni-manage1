import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { handleAdminLogin } from "./routes/auth";
import {
  handleGetUniversityData,
  handleUpdateProfile,
  handleAddCourse,
  handleDeleteCourse,
  handleAddSchedule,
  handleDeleteSchedule,
  handleAddExam,
  handleDeleteExam,
  handleUpdateRoutineImage,
  handleAddMaterial,
  handleDeleteMaterial,
  handleAddNotice,
  handleDeleteNotice,
  handleGetNotifications,
  handleMarkNotificationRead,
  handleDeleteNotification
} from "./routes/university";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true, limit: "10mb" }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);
  app.post("/api/auth/admin-login", handleAdminLogin);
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

  // Materials
  app.post("/api/materials", handleAddMaterial);
  app.delete("/api/materials/:id", handleDeleteMaterial);

  // Notices
  app.post("/api/notices", handleAddNotice);
  app.delete("/api/notices/:id", handleDeleteNotice);

  // Notifications
  app.get("/api/notifications", handleGetNotifications);
  app.patch("/api/notifications/:id/read", handleMarkNotificationRead);
  app.delete("/api/notifications/:id", handleDeleteNotification);

  return app;
}
