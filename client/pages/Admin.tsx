import { Layout } from "@/components/Layout";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { UniversityDataResponse, Course, ScheduleItem, ExamItem } from "@shared/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, FileUp, ImageIcon, Trash2, Send, Save, Clock, Calendar } from "lucide-react";
import { useState, useRef } from "react";
import { toast } from "sonner";

export default function Admin() {
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  // Queries
  const { data, isLoading } = useQuery<UniversityDataResponse>({
    queryKey: ["university-data"],
    queryFn: async () => {
      const response = await fetch("/api/university-data");
      if (!response.ok) throw new Error("Failed to fetch data");
      return response.json();
    },
  });

  // Mutations
  const addCourse = useMutation({
    mutationFn: async (course: Partial<Course>) => {
      const res = await fetch("/api/courses", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(course) });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["university-data"] });
      toast.success("Course added successfully");
    }
  });

  const deleteCourse = useMutation({
    mutationFn: async (id: string) => {
      await fetch(`/api/courses/${id}`, { method: "DELETE" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["university-data"] });
      toast.success("Course deleted successfully");
    }
  });

  const addSchedule = useMutation({
    mutationFn: async (item: Partial<ScheduleItem>) => {
      const res = await fetch("/api/schedule", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(item) });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["university-data"] });
      toast.success("Schedule item added");
    }
  });

  const deleteSchedule = useMutation({
    mutationFn: async (id: string) => {
      await fetch(`/api/schedule/${id}`, { method: "DELETE" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["university-data"] });
      toast.success("Schedule item deleted");
    }
  });

  const addExam = useMutation({
    mutationFn: async (item: Partial<ExamItem>) => {
      const res = await fetch("/api/exams", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(item) });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["university-data"] });
      toast.success("Exam reminder set");
    }
  });

  const deleteExam = useMutation({
    mutationFn: async (id: string) => {
      await fetch(`/api/exams/${id}`, { method: "DELETE" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["university-data"] });
      toast.success("Exam reminder removed");
    }
  });

  const updateRoutineImage = useMutation({
    mutationFn: async (url: string) => {
      const res = await fetch("/api/routine-image", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url }) });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["university-data"] });
      toast.success("Routine image updated");
    }
  });

  // Form states
  const [newCourse, setNewCourse] = useState({ name: "", code: "", department: "CSE", teacher: "", color: "#3B82F6" });
  const [newSchedule, setNewSchedule] = useState({ day: "Monday", startTime: "09:00", endTime: "10:30", courseId: "", room: "", type: "lecture" });
  const [newExam, setNewExam] = useState({ date: "", time: "", courseId: "", room: "", type: "midterm" });

  if (isLoading) return <Layout title="Admin"><div className="animate-pulse h-64 bg-muted rounded-xl" /></Layout>;

  return (
    <Layout title="University Admin Console">
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">University Management</h1>
            <p className="text-muted-foreground mt-1">Configure all university schedules and materials.</p>
          </div>
          <Badge className="bg-primary/10 text-primary border-primary/20 p-2">ADMIN ACCESS</Badge>
        </div>

        <Tabs defaultValue="courses" className="space-y-6">
          <TabsList className="bg-slate-100 p-1 rounded-xl h-auto flex flex-wrap gap-1 shadow-inner border">
            <TabsTrigger value="courses" className="rounded-lg px-6 py-2">Courses</TabsTrigger>
            <TabsTrigger value="routine" className="rounded-lg px-6 py-2">Routine</TabsTrigger>
            <TabsTrigger value="exams" className="rounded-lg px-6 py-2">Exams</TabsTrigger>
            <TabsTrigger value="materials" className="rounded-lg px-6 py-2">Materials</TabsTrigger>
          </TabsList>

          {/* COURSES TAB */}
          <TabsContent value="courses" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="grid gap-6 lg:grid-cols-12">
              <Card className="lg:col-span-4 border-slate-200">
                <CardHeader className="bg-slate-50/50">
                  <CardTitle className="text-lg">Add New Course</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase">Course Name</Label>
                    <Input placeholder="e.g. Operating Systems" value={newCourse.name} onChange={e => setNewCourse({...newCourse, name: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase">Code</Label>
                    <Input placeholder="CSE301" value={newCourse.code} onChange={e => setNewCourse({...newCourse, code: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase">Teacher</Label>
                    <Input placeholder="Dr. Name" value={newCourse.teacher} onChange={e => setNewCourse({...newCourse, teacher: e.target.value})} />
                  </div>
                  <Button className="w-full" onClick={() => addCourse.mutate(newCourse)}>Add Course</Button>
                </CardContent>
              </Card>

              <Card className="lg:col-span-8 overflow-hidden">
                <Table>
                  <TableHeader className="bg-slate-50">
                    <TableRow>
                      <TableHead>Code</TableHead>
                      <TableHead>Course Name</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data?.courses.map(course => (
                      <TableRow key={course.id}>
                        <TableCell className="font-mono font-bold">{course.code}</TableCell>
                        <TableCell>{course.name}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" onClick={() => deleteCourse.mutate(course.id)}>
                            <Trash2 className="size-4 text-destructive" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </div>
          </TabsContent>

          {/* ROUTINE TAB */}
          <TabsContent value="routine" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="grid gap-6 lg:grid-cols-12">
              <Card className="lg:col-span-4 border-slate-200">
                <CardHeader className="bg-slate-50/50">
                  <CardTitle className="text-lg">Add Schedule Item</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-bold uppercase">Day</Label>
                      <select className="w-full h-10 border rounded-md px-3 text-sm" value={newSchedule.day} onChange={e => setNewSchedule({...newSchedule, day: e.target.value as any})}>
                        {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map(d => <option key={d}>{d}</option>)}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-bold uppercase">Type</Label>
                      <select className="w-full h-10 border rounded-md px-3 text-sm" value={newSchedule.type} onChange={e => setNewSchedule({...newSchedule, type: e.target.value as any})}>
                        <option value="lecture">Lecture</option>
                        <option value="lab">Lab</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase">Course</Label>
                    <select className="w-full h-10 border rounded-md px-3 text-sm" value={newSchedule.courseId} onChange={e => setNewSchedule({...newSchedule, courseId: e.target.value})}>
                      <option value="">Select Course</option>
                      {data?.courses.map(c => <option key={c.id} value={c.id}>{c.code} - {c.name}</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-bold uppercase">Start Time</Label>
                      <Input type="time" value={newSchedule.startTime} onChange={e => setNewSchedule({...newSchedule, startTime: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-bold uppercase">End Time</Label>
                      <Input type="time" value={newSchedule.endTime} onChange={e => setNewSchedule({...newSchedule, endTime: e.target.value})} />
                    </div>
                  </div>
                  <Button className="w-full" onClick={() => addSchedule.mutate(newSchedule)}>Add to Routine</Button>
                </CardContent>
              </Card>

              <Card className="lg:col-span-8 overflow-hidden">
                <Table>
                  <TableHeader className="bg-slate-50">
                    <TableRow>
                      <TableHead>Day</TableHead>
                      <TableHead>Time</TableHead>
                      <TableHead>Course</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data?.schedule.sort((a,b) => a.day.localeCompare(b.day)).map(item => (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium">{item.day}</TableCell>
                        <TableCell className="text-xs font-mono">{item.startTime} - {item.endTime}</TableCell>
                        <TableCell className="text-xs">{data.courses.find(c => c.id === item.courseId)?.name}</TableCell>
                        <TableCell className="text-right">
                           <Button variant="ghost" size="icon" onClick={() => deleteSchedule.mutate(item.id)}>
                             <Trash2 className="size-4 text-destructive" />
                           </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </div>
          </TabsContent>

          {/* EXAMS TAB - MANUALLY SET BY ADMIN */}
          <TabsContent value="exams" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="grid gap-6 lg:grid-cols-12">
              <Card className="lg:col-span-4 border-slate-200">
                <CardHeader className="bg-slate-50/50">
                  <CardTitle className="text-lg">Set Exam Reminder</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                   <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase">Course</Label>
                    <select className="w-full h-10 border rounded-md px-3 text-sm" value={newExam.courseId} onChange={e => setNewExam({...newExam, courseId: e.target.value})}>
                      <option value="">Select Course</option>
                      {data?.courses.map(c => <option key={c.id} value={c.id}>{c.code} - {c.name}</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase">Date</Label>
                      <Input type="date" value={newExam.date} onChange={e => setNewExam({...newExam, date: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase">Type</Label>
                      <select className="w-full h-10 border rounded-md px-3 text-sm" value={newExam.type} onChange={e => setNewExam({...newExam, type: e.target.value as any})}>
                        <option value="midterm">Midterm</option>
                        <option value="final">Final</option>
                        <option value="quiz">Quiz</option>
                      </select>
                    </div>
                  </div>
                  <Button className="w-full" onClick={() => addExam.mutate(newExam)}>Set Reminder</Button>
                </CardContent>
              </Card>

              <Card className="lg:col-span-8 overflow-hidden">
                <Table>
                  <TableHeader className="bg-slate-50">
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Course</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data?.exams.map(exam => (
                      <TableRow key={exam.id}>
                        <TableCell className="font-medium">{exam.date}</TableCell>
                        <TableCell className="text-xs">{data.courses.find(c => c.id === exam.courseId)?.name}</TableCell>
                        <TableCell><Badge variant="outline">{exam.type}</Badge></TableCell>
                        <TableCell className="text-right">
                           <Button variant="ghost" size="icon" onClick={() => deleteExam.mutate(exam.id)}>
                             <Trash2 className="size-4 text-destructive" />
                           </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </div>
          </TabsContent>

          {/* MATERIALS TAB */}
          <TabsContent value="materials" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
             <div className="grid gap-6 md:grid-cols-2">
               <Card className="p-8 border-dashed border-2 flex flex-col items-center justify-center hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => toast.info("PDF upload simulator opened")}>
                  <FileUp className="size-10 text-primary mb-4" />
                  <h3 className="font-bold">Upload Course PDF</h3>
                  <p className="text-xs text-muted-foreground mt-1">Syllabus, notes, etc.</p>
               </Card>
               <Card className="p-8 border-dashed border-2 flex flex-col items-center justify-center hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => {
                 const url = prompt("Enter Routine Image URL:", data?.routineImageUrl);
                 if (url) updateRoutineImage.mutate(url);
               }}>
                  <ImageIcon className="size-10 text-blue-500 mb-4" />
                  <h3 className="font-bold">Update Routine Image</h3>
                  <p className="text-xs text-muted-foreground mt-1">Directly set the routine image URL.</p>
               </Card>
             </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
