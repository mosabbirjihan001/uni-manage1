/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  department: string;
  teacher: string;
  color: string;
}

export interface ScheduleItem {
  id: string;
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
  startTime: string;
  endTime: string;
  courseId: string;
  room: string;
  type: "lecture" | "lab";
}

export interface ExamItem {
  id: string;
  date: string;
  time: string;
  courseId: string;
  room: string;
  type: "midterm" | "final" | "quiz";
}

export interface UniversityDataResponse {
  courses: Course[];
  schedule: ScheduleItem[];
  exams: ExamItem[];
}
