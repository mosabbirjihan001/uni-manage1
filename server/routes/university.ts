import { RequestHandler } from "express";
import { UniversityDataResponse, Course, ScheduleItem, ExamItem, Material } from "@shared/api";

// In-memory "database"
let courses: Course[] = [
  { id: "c1", name: "Data Structures and Algorithms", code: "CSE201", department: "Computer Science", teacher: "Dr. Alan Turing", color: "#3B82F6" },
  { id: "c2", name: "Database Management Systems", code: "CSE202", department: "Computer Science", teacher: "Dr. Grace Hopper", color: "#10B981" },
  { id: "c3", name: "Operating Systems", code: "CSE301", department: "Computer Science", teacher: "Dr. Linus Torvalds", color: "#F59E0B" },
];

let schedule: ScheduleItem[] = [
  { id: "s1", day: "Monday", startTime: "09:00", endTime: "10:30", courseId: "c1", room: "LT-101", type: "lecture" },
  { id: "s2", day: "Monday", startTime: "11:00", endTime: "12:30", courseId: "c2", room: "Lab-3", type: "lab" },
];

let exams: ExamItem[] = [
  { id: "e1", date: "2024-05-15", time: "10:00 AM", courseId: "c1", room: "Main Hall", type: "midterm" },
];

let materials: Material[] = [
  { id: "m1", courseId: "c1", title: "Lec 1: Intro to DSA", type: "pdf", url: "data:text/plain;charset=utf-8,Mock DSA Content", uploadedAt: "2024-03-01" },
  { id: "m2", courseId: "c1", title: "Array vs LinkedList Diagram", type: "image", url: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&auto=format&fit=crop&q=60", uploadedAt: "2024-03-05" },
];

let routineImageUrl = "https://images.unsplash.com/photo-1506784919141-93504d22474b?w=1200&auto=format&fit=crop&q=60";

export const handleGetUniversityData: RequestHandler = (req, res) => {
  res.json({ courses, schedule, exams, materials, routineImageUrl });
};

export const handleUpdateProfile: RequestHandler = (req, res) => {
  res.json({ message: "Profile updated successfully" });
};

// CRUD for Courses
export const handleAddCourse: RequestHandler = (req, res) => {
  const newCourse = { ...req.body, id: `c${Date.now()}` };
  courses.push(newCourse);
  res.json(newCourse);
};

export const handleDeleteCourse: RequestHandler = (req, res) => {
  const { id } = req.params;
  courses = courses.filter(c => c.id !== id);
  res.json({ message: "Course deleted" });
};

// CRUD for Schedule
export const handleAddSchedule: RequestHandler = (req, res) => {
  const newItem = { ...req.body, id: `s${Date.now()}` };
  schedule.push(newItem);
  res.json(newItem);
};

export const handleDeleteSchedule: RequestHandler = (req, res) => {
  const { id } = req.params;
  schedule = schedule.filter(s => s.id !== id);
  res.json({ message: "Schedule item deleted" });
};

// CRUD for Exams
export const handleAddExam: RequestHandler = (req, res) => {
  const newItem = { ...req.body, id: `e${Date.now()}` };
  exams.push(newItem);
  res.json(newItem);
};

export const handleDeleteExam: RequestHandler = (req, res) => {
  const { id } = req.params;
  exams = exams.filter(e => e.id !== id);
  res.json({ message: "Exam item deleted" });
};

export const handleUpdateRoutineImage: RequestHandler = (req, res) => {
  routineImageUrl = req.body.url;
  res.json({ routineImageUrl });
};
