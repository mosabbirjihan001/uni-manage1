import { RequestHandler } from "express";
import { AuthResponse, User } from "@shared/api";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "admin@university.edu";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "admin123";

export const handleAdminLogin: RequestHandler = (req, res) => {
  const { email, password } = req.body as { email?: string; password?: string };

  if (!email || !password || email.toLowerCase() !== ADMIN_EMAIL.toLowerCase() || password !== ADMIN_PASSWORD) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const user: User = {
    id: "admin",
    name: "University Admin",
    email: ADMIN_EMAIL,
    role: "admin",
    department: "Administration",
    batch: "Staff",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=University%20Admin",
  };

  const response: AuthResponse = {
    user,
    token: "server-admin-session",
  };

  res.json(response);
};
