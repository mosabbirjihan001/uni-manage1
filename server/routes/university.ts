import { RequestHandler } from "express";
import { UniversityDataResponse, Course, ScheduleItem, ExamItem, Material } from "@shared/api";

const courses: Course[] = [
  { id: "c1", name: "Data Structures and Algorithms", code: "CSE201", department: "Computer Science", teacher: "Dr. Alan Turing", color: "#3B82F6" },
  { id: "c2", name: "Database Management Systems", code: "CSE202", department: "Computer Science", teacher: "Dr. Grace Hopper", color: "#10B981" },
  { id: "c3", name: "Operating Systems", code: "CSE301", department: "Computer Science", teacher: "Dr. Linus Torvalds", color: "#F59E0B" },
  { id: "c4", name: "Software Engineering", code: "CSE302", department: "Computer Science", teacher: "Dr. Margaret Hamilton", color: "#8B5CF6" },
  { id: "c5", name: "Artificial Intelligence", code: "CSE401", department: "Computer Science", teacher: "Dr. Geoffrey Hinton", color: "#EC4899" },
];

const schedule: ScheduleItem[] = [
  { id: "s1", day: "Monday", startTime: "09:00", endTime: "10:30", courseId: "c1", room: "LT-101", type: "lecture" },
  { id: "s2", day: "Monday", startTime: "11:00", endTime: "12:30", courseId: "c2", room: "Lab-3", type: "lab" },
  { id: "s3", day: "Tuesday", startTime: "09:00", endTime: "10:30", courseId: "c3", room: "LT-202", type: "lecture" },
  { id: "s4", day: "Wednesday", startTime: "09:00", endTime: "10:30", courseId: "c1", room: "LT-101", type: "lecture" },
  { id: "s5", day: "Thursday", startTime: "14:00", endTime: "15:30", courseId: "c4", room: "LT-301", type: "lecture" },
  { id: "s6", day: "Friday", startTime: "10:00", endTime: "11:30", courseId: "c5", room: "LT-401", type: "lecture" },
];

const exams: ExamItem[] = [
  { id: "e1", date: "2024-05-15", time: "10:00 AM", courseId: "c1", room: "Main Hall", type: "midterm" },
  { id: "e2", date: "2024-05-18", time: "02:00 PM", courseId: "c2", room: "Room 405", type: "midterm" },
  { id: "e3", date: "2024-06-20", time: "09:00 AM", courseId: "c3", room: "Exam Center", type: "final" },
];

const materials: Material[] = [
  { id: "m1", courseId: "c1", title: "Lec 1: Intro to DSA", type: "pdf", url: "#", uploadedAt: "2024-03-01" },
  { id: "m2", courseId: "c1", title: "Array vs LinkedList Diagram", type: "image", url: "#", uploadedAt: "2024-03-05" },
  { id: "m3", courseId: "c2", title: "SQL Cheat Sheet", type: "pdf", url: "#", uploadedAt: "2024-03-10" },
];

export const handleGetUniversityData: RequestHandler = (req, res) => {
  const data: UniversityDataResponse = {
    courses,
    schedule,
    exams,
    materials
  };
  res.json(data);
};

export const handleUpdateProfile: RequestHandler = (req, res) => {
  // In a real app, update DB
  res.json({ message: "Profile updated successfully" });
};
