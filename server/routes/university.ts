import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import path from "path";
import { RequestHandler } from "express";
import { Course, ExamItem, Material, NotificationItem, ScheduleItem, UniversityDataResponse } from "@shared/api";

type UniversityStore = Required<UniversityDataResponse>;

const defaultStore: UniversityStore = {
  courses: [
    { id: "c1", name: "Data Structures and Algorithms", code: "CSE201", department: "Computer Science", teacher: "Dr. Alan Turing", color: "#3B82F6" },
    { id: "c2", name: "Database Management Systems", code: "CSE202", department: "Computer Science", teacher: "Dr. Grace Hopper", color: "#10B981" },
    { id: "c3", name: "Operating Systems", code: "CSE301", department: "Computer Science", teacher: "Dr. Linus Torvalds", color: "#F59E0B" },
  ],
  schedule: [
    { id: "s1", day: "Monday", startTime: "09:00", endTime: "10:30", courseId: "c1", room: "LT-101", type: "lecture" },
    { id: "s2", day: "Monday", startTime: "11:00", endTime: "12:30", courseId: "c2", room: "Lab-3", type: "lab" },
  ],
  exams: [
    { id: "e1", date: "2024-05-15", time: "10:00 AM", courseId: "c1", room: "Main Hall", type: "midterm" },
  ],
  materials: [
    { id: "m1", courseId: "c1", title: "Lec 1: Intro to DSA", type: "pdf", url: "data:text/plain;charset=utf-8,Mock DSA Content", uploadedAt: "2024-03-01" },
    { id: "m2", courseId: "c1", title: "Array vs LinkedList Diagram", type: "image", url: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&auto=format&fit=crop&q=60", uploadedAt: "2024-03-05" },
  ],
  routineImageUrl: "https://images.unsplash.com/photo-1506784919141-93504d22474b?w=1200&auto=format&fit=crop&q=60",
  notifications: [
    { id: "n1", title: "Welcome to UniManage", message: "Your university portal is ready.", time: new Date().toISOString(), read: false, category: "system" },
    { id: "n2", title: "Exam Reminder", message: "Data Structures midterm is scheduled.", time: new Date().toISOString(), read: false, category: "exam" },
  ],
};

const dataFilePath = process.env.UNIVERSITY_DATA_FILE || path.join(process.cwd(), "data", "university-data.json");

const cloneDefaultStore = (): UniversityStore => JSON.parse(JSON.stringify(defaultStore));

const ensureDataDirectory = () => {
  mkdirSync(path.dirname(dataFilePath), { recursive: true });
};

const normalizeStore = (value: Partial<UniversityStore>): UniversityStore => ({
  ...cloneDefaultStore(),
  ...value,
  courses: value.courses || [],
  schedule: value.schedule || [],
  exams: value.exams || [],
  materials: value.materials || [],
  notifications: value.notifications || [],
  routineImageUrl: value.routineImageUrl || defaultStore.routineImageUrl,
});

const loadStore = (): UniversityStore => {
  ensureDataDirectory();

  if (!existsSync(dataFilePath)) {
    const initialStore = cloneDefaultStore();
    writeFileSync(dataFilePath, JSON.stringify(initialStore, null, 2), "utf-8");
    return initialStore;
  }

  try {
    return normalizeStore(JSON.parse(readFileSync(dataFilePath, "utf-8")));
  } catch {
    const recoveredStore = cloneDefaultStore();
    writeFileSync(dataFilePath, JSON.stringify(recoveredStore, null, 2), "utf-8");
    return recoveredStore;
  }
};

let store = loadStore();

const saveStore = () => {
  ensureDataDirectory();
  writeFileSync(dataFilePath, JSON.stringify(store, null, 2), "utf-8");
};

const createNotification = (title: string, message: string, category: NotificationItem["category"]) => {
  const notification: NotificationItem = {
    id: `n${Date.now()}${Math.random().toString(36).slice(2, 7)}`,
    title,
    message,
    time: new Date().toISOString(),
    read: false,
    category,
  };
  store.notifications = [notification, ...store.notifications].slice(0, 50);
  return notification;
};

export const handleGetUniversityData: RequestHandler = (_req, res) => {
  res.json(store);
};

export const handleUpdateProfile: RequestHandler = (_req, res) => {
  createNotification("Profile Updated", "Your profile information was saved.", "profile");
  saveStore();
  res.json({ message: "Profile updated successfully" });
};

export const handleAddCourse: RequestHandler = (req, res) => {
  const newCourse: Course = { ...req.body, id: `c${Date.now()}` };
  store.courses.push(newCourse);
  createNotification("Course Added", `${newCourse.code} was added to the catalog.`, "course");
  saveStore();
  res.json(newCourse);
};

export const handleDeleteCourse: RequestHandler = (req, res) => {
  const { id } = req.params;
  const course = store.courses.find(c => c.id === id);
  store.courses = store.courses.filter(c => c.id !== id);
  store.schedule = store.schedule.filter(s => s.courseId !== id);
  store.exams = store.exams.filter(e => e.courseId !== id);
  store.materials = store.materials.filter(m => m.courseId !== id);
  createNotification("Course Deleted", `${course?.code || "A course"} and related items were removed.`, "course");
  saveStore();
  res.json({ message: "Course deleted" });
};

export const handleAddSchedule: RequestHandler = (req, res) => {
  const newItem: ScheduleItem = { ...req.body, id: `s${Date.now()}` };
  store.schedule.push(newItem);
  createNotification("Routine Updated", `A ${newItem.type} was added on ${newItem.day}.`, "routine");
  saveStore();
  res.json(newItem);
};

export const handleDeleteSchedule: RequestHandler = (req, res) => {
  const { id } = req.params;
  store.schedule = store.schedule.filter(s => s.id !== id);
  createNotification("Routine Updated", "A schedule item was deleted.", "routine");
  saveStore();
  res.json({ message: "Schedule item deleted" });
};

export const handleAddExam: RequestHandler = (req, res) => {
  const newItem: ExamItem = { ...req.body, id: `e${Date.now()}` };
  store.exams.push(newItem);
  createNotification("Exam Reminder Set", `A ${newItem.type} exam was scheduled for ${newItem.date}.`, "exam");
  saveStore();
  res.json(newItem);
};

export const handleDeleteExam: RequestHandler = (req, res) => {
  const { id } = req.params;
  store.exams = store.exams.filter(e => e.id !== id);
  createNotification("Exam Reminder Removed", "An exam reminder was deleted.", "exam");
  saveStore();
  res.json({ message: "Exam item deleted" });
};

export const handleUpdateRoutineImage: RequestHandler = (req, res) => {
  store.routineImageUrl = req.body.url;
  createNotification("Routine Image Updated", "The official routine image was updated.", "routine");
  saveStore();
  res.json({ routineImageUrl: store.routineImageUrl });
};

export const handleAddMaterial: RequestHandler = (req, res) => {
  const { courseId, title, type, url } = req.body as Partial<Material>;

  if (!courseId || !title || !type || !url || !["pdf", "image"].includes(type)) {
    return res.status(400).json({ message: "courseId, title, type and url are required" });
  }

  const course = store.courses.find(c => c.id === courseId);
  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }

  const material: Material = {
    id: `m${Date.now()}`,
    courseId,
    title,
    type,
    url,
    uploadedAt: new Date().toISOString().slice(0, 10),
  };

  store.materials = [material, ...store.materials];
  createNotification("Material Uploaded", `${title} was uploaded for ${course.code}.`, "material");
  saveStore();
  res.status(201).json(material);
};

export const handleDeleteMaterial: RequestHandler = (req, res) => {
  const { id } = req.params;
  const material = store.materials.find(m => m.id === id);
  store.materials = store.materials.filter(m => m.id !== id);
  createNotification("Material Deleted", `${material?.title || "A material"} was removed.`, "material");
  saveStore();
  res.json({ message: "Material deleted" });
};

export const handleGetNotifications: RequestHandler = (_req, res) => {
  res.json({ notifications: store.notifications });
};

export const handleMarkNotificationRead: RequestHandler = (req, res) => {
  const { id } = req.params;
  store.notifications = store.notifications.map(n => n.id === id ? { ...n, read: true } : n);
  saveStore();
  res.json({ message: "Notification marked as read" });
};

export const handleDeleteNotification: RequestHandler = (req, res) => {
  const { id } = req.params;
  store.notifications = store.notifications.filter(n => n.id !== id);
  saveStore();
  res.json({ message: "Notification deleted" });
};
