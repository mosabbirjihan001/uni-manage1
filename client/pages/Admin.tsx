import { Layout } from "@/components/Layout";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { UniversityDataResponse, Course, ScheduleItem, ExamItem, Material, NoticeItem } from "@shared/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { BellPlus, BookOpen, CalendarDays, Check, Clock3, Database, FileText, FileUp, GraduationCap, ImageIcon, Megaphone, Moon, Palette, Plus, ShieldCheck, Sun, Trash2 } from "lucide-react";
import { useState, useRef } from "react";
import { toast } from "sonner";
import { ThemeMode, ThemePalette, useTheme } from "@/hooks/use-theme";

export default function Admin() {
  const queryClient = useQueryClient();
  const { mode, palette, setMode, setPalette } = useTheme();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const routineFileInputRef = useRef<HTMLInputElement>(null);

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
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      setNewCourse({ name: "", code: "", department: "CSE", teacher: "", color: "#3B82F6" });
      toast.success("Course added successfully");
    }
  });

  const deleteCourse = useMutation({
    mutationFn: async (id: string) => {
      await fetch(`/api/courses/${id}`, { method: "DELETE" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["university-data"] });
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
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
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      setNewSchedule({ day: "Monday", startTime: "09:00", endTime: "10:30", courseId: "", room: "", type: "lecture" });
      toast.success("Schedule item added");
    }
  });

  const deleteSchedule = useMutation({
    mutationFn: async (id: string) => {
      await fetch(`/api/schedule/${id}`, { method: "DELETE" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["university-data"] });
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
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
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      setNewExam({ date: "", time: "", courseId: "", room: "", type: "midterm" });
      toast.success("Exam reminder set");
    }
  });

  const deleteExam = useMutation({
    mutationFn: async (id: string) => {
      await fetch(`/api/exams/${id}`, { method: "DELETE" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["university-data"] });
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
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
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      if (routineFileInputRef.current) routineFileInputRef.current.value = "";
      toast.success("Routine image updated");
    }
  });

  const addMaterial = useMutation({
    mutationFn: async (material: Omit<Material, "id" | "uploadedAt">) => {
      const res = await fetch("/api/materials", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(material) });
      if (!res.ok) throw new Error("Failed to upload material");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["university-data"] });
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      setNewMaterial({ courseId: "", title: "", type: "pdf" });
      if (fileInputRef.current) fileInputRef.current.value = "";
      toast.success("Material uploaded successfully");
    },
    onError: () => toast.error("Material upload failed")
  });

  const deleteMaterial = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/materials/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete material");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["university-data"] });
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      toast.success("Material deleted successfully");
    }
  });

  const addNotice = useMutation({
    mutationFn: async (notice: Omit<NoticeItem, "id" | "publishedAt">) => {
      const res = await fetch("/api/notices", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(notice) });
      if (!res.ok) throw new Error("Failed to publish notice");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["university-data"] });
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      setNewNotice({ title: "", message: "", priority: "normal" });
      toast.success("Notice published to dashboard");
    },
    onError: () => toast.error("Notice publish failed")
  });

  const deleteNotice = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/notices/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete notice");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["university-data"] });
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      toast.success("Notice removed");
    }
  });

  // Form states
  const [newCourse, setNewCourse] = useState({ name: "", code: "", department: "CSE", teacher: "", color: "#3B82F6" });
  const [newSchedule, setNewSchedule] = useState({ day: "Monday", startTime: "09:00", endTime: "10:30", courseId: "", room: "", type: "lecture" });
  const [newExam, setNewExam] = useState({ date: "", time: "", courseId: "", room: "", type: "midterm" });
  const [newMaterial, setNewMaterial] = useState<{ courseId: string; title: string; type: "pdf" | "image" }>({ courseId: "", title: "", type: "pdf" });
  const [newNotice, setNewNotice] = useState<Omit<NoticeItem, "id" | "publishedAt">>({ title: "", message: "", priority: "normal" });
  const palettes: Array<{ id: ThemePalette; label: string; swatch: string }> = [
    { id: "blue", label: "Blue", swatch: "bg-blue-600" },
    { id: "emerald", label: "Emerald", swatch: "bg-emerald-600" },
    { id: "rose", label: "Rose", swatch: "bg-rose-600" },
    { id: "amber", label: "Amber", swatch: "bg-amber-500" },
  ];
  const modes: Array<{ id: ThemeMode; label: string; icon: typeof Sun }> = [
    { id: "light", label: "Light", icon: Sun },
    { id: "dark", label: "Dark", icon: Moon },
  ];
  const dayOrder: Record<ScheduleItem["day"], number> = {
    Monday: 1,
    Tuesday: 2,
    Wednesday: 3,
    Thursday: 4,
    Friday: 5,
    Saturday: 6,
    Sunday: 7,
  };
  const selectClassName = "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

  const readFileAsDataUrl = (file: File) => new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

  const handleMaterialUpload = async () => {
    const file = fileInputRef.current?.files?.[0];
    if (!newMaterial.courseId || !newMaterial.title.trim() || !file) {
      toast.error("Select a course, title and file before uploading");
      return;
    }
    const type = file.type.startsWith("image/") ? "image" : "pdf";
    if (type === "pdf" && file.type !== "application/pdf") {
      toast.error("Only PDF and image files are supported");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Upload files up to 5 MB");
      return;
    }

    const url = await readFileAsDataUrl(file);
    addMaterial.mutate({ courseId: newMaterial.courseId, title: newMaterial.title.trim(), type, url });
  };

  const isSupportedRoutineImageUrl = (value: string) => {
    if (value.startsWith("data:image/")) return true;

    try {
      const url = new URL(value);
      const pathLooksLikeImage = /\.(avif|gif|jpe?g|png|svg|webp)$/i.test(url.pathname);
      const hostUsuallyServesImages = ["i.ibb.co", "images.unsplash.com", "res.cloudinary.com"].some((host) => url.hostname.endsWith(host));
      return ["http:", "https:"].includes(url.protocol) && (pathLooksLikeImage || hostUsuallyServesImages);
    } catch {
      return false;
    }
  };

  const handleRoutineImageUrlSave = () => {
    const url = imageInputRef.current?.value.trim();
    if (!url) {
      toast.error("Enter an image URL first");
      return;
    }
    if (url.includes("ibb.co/") && !url.includes("i.ibb.co/")) {
      toast.error("Use the direct ImgBB image link from i.ibb.co, not the image page link");
      return;
    }
    if (!isSupportedRoutineImageUrl(url)) {
      toast.error("Use a direct image URL ending in jpg, png, webp, gif, svg, or an image CDN URL");
      return;
    }
    updateRoutineImage.mutate(url);
  };

  const handleRoutineImageFileUpload = async () => {
    const file = routineFileInputRef.current?.files?.[0];
    if (!file) {
      toast.error("Choose an image file first");
      return;
    }
    if (!file.type.startsWith("image/")) {
      toast.error("Routine upload only accepts image files");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Upload images up to 5 MB");
      return;
    }

    const url = await readFileAsDataUrl(file);
    updateRoutineImage.mutate(url);
  };

  const handleAddCourse = () => {
    if (!newCourse.name.trim() || !newCourse.code.trim() || !newCourse.teacher.trim()) {
      toast.error("Course name, code and teacher are required");
      return;
    }
    addCourse.mutate(newCourse);
  };

  const handleAddSchedule = () => {
    if (!newSchedule.courseId || !newSchedule.room.trim()) {
      toast.error("Select a course and enter a room");
      return;
    }
    addSchedule.mutate(newSchedule as Partial<ScheduleItem>);
  };

  const handleAddExam = () => {
    if (!newExam.courseId || !newExam.date || !newExam.time || !newExam.room.trim()) {
      toast.error("Course, date, time and room are required");
      return;
    }
    addExam.mutate(newExam as Partial<ExamItem>);
  };

  const handleAddNotice = () => {
    if (!newNotice.title.trim() || !newNotice.message.trim()) {
      toast.error("Notice title and message are required");
      return;
    }
    addNotice.mutate({ ...newNotice, title: newNotice.title.trim(), message: newNotice.message.trim() });
  };

  if (isLoading) return <Layout title="Admin"><div className="animate-pulse h-64 bg-muted rounded-xl" /></Layout>;

  const courses = [...(data?.courses || [])].sort((a, b) => a.code.localeCompare(b.code));
  const schedule = [...(data?.schedule || [])].sort((a, b) => {
    const dayDiff = dayOrder[a.day] - dayOrder[b.day];
    return dayDiff || a.startTime.localeCompare(b.startTime);
  });
  const exams = [...(data?.exams || [])].sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
  const materials = [...(data?.materials || [])].sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
  const notices = [...(data?.notices || [])].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const adminStats = [
    { label: "Courses", value: courses.length, icon: BookOpen },
    { label: "Routine Items", value: schedule.length, icon: CalendarDays },
    { label: "Exams", value: exams.length, icon: GraduationCap },
    { label: "Notices", value: notices.length, icon: Megaphone },
  ];

  return (
    <Layout title="University Admin Console">
      <div className="space-y-6">
        <div className="institution-panel overflow-hidden rounded-lg">
          <div className="grid gap-6 border-b bg-card px-6 py-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="gap-1.5 border-primary/30 bg-primary/10 text-primary">
                  <ShieldCheck className="size-3.5" />
                  Admin Console
                </Badge>
                <Badge variant="secondary" className="gap-1.5">
                  <Database className="size-3.5" />
                  SQLite database active
                </Badge>
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight">University Management</h1>
                <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                  Admin changes are saved on the server in <span className="font-medium text-foreground">data/university-data.sqlite</span> and remain available after refreshes or restarts.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:min-w-[520px]">
              {adminStats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="rounded-md border bg-background/70 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-muted-foreground">{stat.label}</span>
                      <Icon className="size-4 text-primary" />
                    </div>
                    <div className="mt-2 text-2xl font-bold">{stat.value}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <Tabs defaultValue="courses" className="space-y-6">
          <TabsList className="h-auto w-full justify-start overflow-x-auto rounded-lg border bg-card p-1 shadow-sm">
            <TabsTrigger value="courses" className="gap-2 rounded-md px-4 py-2"><BookOpen className="size-4" /> Courses</TabsTrigger>
            <TabsTrigger value="routine" className="gap-2 rounded-md px-4 py-2"><Clock3 className="size-4" /> Routine</TabsTrigger>
            <TabsTrigger value="exams" className="gap-2 rounded-md px-4 py-2"><GraduationCap className="size-4" /> Exams</TabsTrigger>
            <TabsTrigger value="materials" className="gap-2 rounded-md px-4 py-2"><FileText className="size-4" /> Materials</TabsTrigger>
            <TabsTrigger value="notices" className="gap-2 rounded-md px-4 py-2"><Megaphone className="size-4" /> Notices</TabsTrigger>
            <TabsTrigger value="theme" className="gap-2 rounded-md px-4 py-2"><Palette className="size-4" /> Theme</TabsTrigger>
          </TabsList>

          {/* COURSES TAB */}
          <TabsContent value="courses" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="grid gap-6 lg:grid-cols-12">
              <Card className="institution-panel lg:col-span-4">
                <CardHeader className="border-b bg-muted/30">
                  <CardTitle className="text-lg">Add New Course</CardTitle>
                  <CardDescription>Create a course record that other routine, exam, and material entries can use.</CardDescription>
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
                    <Label className="text-xs font-bold uppercase">Department</Label>
                    <Input placeholder="CSE" value={newCourse.department} onChange={e => setNewCourse({...newCourse, department: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase">Teacher</Label>
                    <Input placeholder="Dr. Name" value={newCourse.teacher} onChange={e => setNewCourse({...newCourse, teacher: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase">Course Color</Label>
                    <div className="flex gap-2">
                      <Input type="color" className="h-10 w-14 p-1" value={newCourse.color} onChange={e => setNewCourse({...newCourse, color: e.target.value})} />
                      <Input value={newCourse.color} onChange={e => setNewCourse({...newCourse, color: e.target.value})} />
                    </div>
                  </div>
                  <Button className="w-full gap-2" onClick={handleAddCourse} disabled={addCourse.isPending}>
                    <Plus className="size-4" />
                    {addCourse.isPending ? "Saving..." : "Add Course"}
                  </Button>
                </CardContent>
              </Card>

              <Card className="institution-panel lg:col-span-8 overflow-hidden">
                <CardHeader className="border-b bg-muted/30">
                  <CardTitle className="text-lg">Course Catalog</CardTitle>
                  <CardDescription>{courses.length} saved courses sorted by course code.</CardDescription>
                </CardHeader>
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow>
                      <TableHead>Code</TableHead>
                      <TableHead>Course Name</TableHead>
                      <TableHead>Teacher</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {courses.length ? courses.map(course => (
                      <TableRow key={course.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: course.color }} />
                            <span className="font-mono font-bold">{course.code}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">{course.name}</div>
                          <div className="text-xs text-muted-foreground">{course.department}</div>
                        </TableCell>
                        <TableCell className="text-sm">{course.teacher}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" onClick={() => deleteCourse.mutate(course.id)}>
                            <Trash2 className="size-4 text-destructive" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    )) : (
                      <TableRow>
                        <TableCell colSpan={4} className="py-10 text-center text-sm text-muted-foreground">
                          No courses saved yet.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </Card>
            </div>
          </TabsContent>

          {/* ROUTINE TAB */}
          <TabsContent value="routine" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="grid gap-6 lg:grid-cols-12">
              <Card className="institution-panel lg:col-span-4">
                <CardHeader className="border-b bg-muted/30">
                  <CardTitle className="text-lg">Add Schedule Item</CardTitle>
                  <CardDescription>Build the weekly class routine from saved courses.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-bold uppercase">Day</Label>
                      <select className={selectClassName} value={newSchedule.day} onChange={e => setNewSchedule({...newSchedule, day: e.target.value as any})}>
                        {Object.keys(dayOrder).map(d => <option key={d}>{d}</option>)}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-bold uppercase">Type</Label>
                      <select className={selectClassName} value={newSchedule.type} onChange={e => setNewSchedule({...newSchedule, type: e.target.value as any})}>
                        <option value="lecture">Lecture</option>
                        <option value="lab">Lab</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase">Course</Label>
                    <select className={selectClassName} value={newSchedule.courseId} onChange={e => setNewSchedule({...newSchedule, courseId: e.target.value})}>
                      <option value="">Select Course</option>
                      {courses.map(c => <option key={c.id} value={c.id}>{c.code} - {c.name}</option>)}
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
                  <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase">Room</Label>
                    <Input placeholder="LT-101 / Lab-3" value={newSchedule.room} onChange={e => setNewSchedule({...newSchedule, room: e.target.value})} />
                  </div>
                  <Button className="w-full gap-2" onClick={handleAddSchedule} disabled={addSchedule.isPending}>
                    <Plus className="size-4" />
                    {addSchedule.isPending ? "Saving..." : "Add to Routine"}
                  </Button>
                </CardContent>
              </Card>

              <Card className="institution-panel lg:col-span-8 overflow-hidden">
                <CardHeader className="border-b bg-muted/30">
                  <CardTitle className="text-lg">Weekly Routine</CardTitle>
                  <CardDescription>{schedule.length} saved entries sorted by weekday and start time.</CardDescription>
                </CardHeader>
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow>
                      <TableHead>Day</TableHead>
                      <TableHead>Time</TableHead>
                      <TableHead>Course</TableHead>
                      <TableHead>Room</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {schedule.length ? schedule.map(item => (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium">{item.day}</TableCell>
                        <TableCell className="text-xs font-mono">{item.startTime} - {item.endTime}</TableCell>
                        <TableCell className="text-xs">{data?.courses.find(c => c.id === item.courseId)?.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{item.room}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                           <Button variant="ghost" size="icon" onClick={() => deleteSchedule.mutate(item.id)}>
                             <Trash2 className="size-4 text-destructive" />
                           </Button>
                        </TableCell>
                      </TableRow>
                    )) : (
                      <TableRow>
                        <TableCell colSpan={5} className="py-10 text-center text-sm text-muted-foreground">
                          No routine entries saved yet.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </Card>
            </div>
          </TabsContent>

          {/* EXAMS TAB - MANUALLY SET BY ADMIN */}
          <TabsContent value="exams" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="grid gap-6 lg:grid-cols-12">
              <Card className="institution-panel lg:col-span-4">
                <CardHeader className="border-b bg-muted/30">
                  <CardTitle className="text-lg">Set Exam Reminder</CardTitle>
                  <CardDescription>Publish upcoming quizzes, midterms, and finals.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                   <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase">Course</Label>
                    <select className={selectClassName} value={newExam.courseId} onChange={e => setNewExam({...newExam, courseId: e.target.value})}>
                      <option value="">Select Course</option>
                      {courses.map(c => <option key={c.id} value={c.id}>{c.code} - {c.name}</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase">Date</Label>
                      <Input type="date" value={newExam.date} onChange={e => setNewExam({...newExam, date: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase">Time</Label>
                      <Input type="time" value={newExam.time} onChange={e => setNewExam({...newExam, time: e.target.value})} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase">Room</Label>
                      <Input placeholder="Main Hall" value={newExam.room} onChange={e => setNewExam({...newExam, room: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase">Type</Label>
                      <select className={selectClassName} value={newExam.type} onChange={e => setNewExam({...newExam, type: e.target.value as any})}>
                        <option value="midterm">Midterm</option>
                        <option value="final">Final</option>
                        <option value="quiz">Quiz</option>
                      </select>
                    </div>
                  </div>
                  <Button className="w-full gap-2" onClick={handleAddExam} disabled={addExam.isPending}>
                    <Plus className="size-4" />
                    {addExam.isPending ? "Saving..." : "Set Reminder"}
                  </Button>
                </CardContent>
              </Card>

              <Card className="institution-panel lg:col-span-8 overflow-hidden">
                <CardHeader className="border-b bg-muted/30">
                  <CardTitle className="text-lg">Exam Schedule</CardTitle>
                  <CardDescription>{exams.length} saved exam notices sorted by date.</CardDescription>
                </CardHeader>
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Course</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Room</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {exams.length ? exams.map(exam => (
                      <TableRow key={exam.id}>
                        <TableCell>
                          <div className="font-medium">{exam.date}</div>
                          <div className="text-xs text-muted-foreground">{exam.time}</div>
                        </TableCell>
                        <TableCell className="text-xs">{data?.courses.find(c => c.id === exam.courseId)?.name}</TableCell>
                        <TableCell><Badge variant="outline">{exam.type}</Badge></TableCell>
                        <TableCell className="text-sm">{exam.room}</TableCell>
                        <TableCell className="text-right">
                           <Button variant="ghost" size="icon" onClick={() => deleteExam.mutate(exam.id)}>
                             <Trash2 className="size-4 text-destructive" />
                           </Button>
                        </TableCell>
                      </TableRow>
                    )) : (
                      <TableRow>
                        <TableCell colSpan={5} className="py-10 text-center text-sm text-muted-foreground">
                          No exam reminders saved yet.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </Card>
            </div>
          </TabsContent>

          {/* MATERIALS TAB */}
          <TabsContent value="materials" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
             <div className="grid gap-6 lg:grid-cols-12">
               <Card className="institution-panel lg:col-span-4">
                 <CardHeader className="border-b bg-muted/30">
                   <CardTitle className="text-lg">Upload Course Material</CardTitle>
                   <CardDescription>PDF notes and image resources are stored as downloadable data URLs.</CardDescription>
                 </CardHeader>
                 <CardContent className="space-y-4 pt-6">
                   <div className="space-y-2">
                     <Label className="text-xs font-bold uppercase">Course</Label>
                     <select className={selectClassName} value={newMaterial.courseId} onChange={e => setNewMaterial({...newMaterial, courseId: e.target.value})}>
                       <option value="">Select Course</option>
                       {courses.map(c => <option key={c.id} value={c.id}>{c.code} - {c.name}</option>)}
                     </select>
                   </div>
                   <div className="space-y-2">
                     <Label className="text-xs font-bold uppercase">Title</Label>
                     <Input placeholder="Lecture notes / diagram title" value={newMaterial.title} onChange={e => setNewMaterial({...newMaterial, title: e.target.value})} />
                   </div>
                   <div className="space-y-2">
                     <Label className="text-xs font-bold uppercase">File</Label>
                     <Input ref={fileInputRef} type="file" accept="application/pdf,image/*" />
                   </div>
                   <Button className="w-full" onClick={handleMaterialUpload} disabled={addMaterial.isPending}>
                     <FileUp className="mr-2 size-4" />
                     {addMaterial.isPending ? "Uploading..." : "Upload Material"}
                   </Button>
                 </CardContent>
               </Card>

               <Card className="institution-panel lg:col-span-8 overflow-hidden">
                 <CardHeader className="border-b bg-muted/30">
                   <CardTitle className="text-lg">Material Library</CardTitle>
                   <CardDescription>{materials.length} saved files available to students.</CardDescription>
                 </CardHeader>
                 <Table>
                   <TableHeader className="bg-muted/50">
                     <TableRow>
                       <TableHead>Material</TableHead>
                       <TableHead>Course</TableHead>
                       <TableHead>Uploaded</TableHead>
                       <TableHead className="text-right">Actions</TableHead>
                     </TableRow>
                   </TableHeader>
                   <TableBody>
                     {materials.length ? materials.map(material => {
                       const course = data?.courses.find(c => c.id === material.courseId);
                       return (
                         <TableRow key={material.id}>
                           <TableCell>
                             <div className="flex items-center gap-2">
                               {material.type === "pdf" ? <FileText className="size-4 text-red-500" /> : <ImageIcon className="size-4 text-blue-500" />}
                               <span className="font-medium">{material.title}</span>
                             </div>
                           </TableCell>
                           <TableCell className="text-xs">{course?.code || "Unknown"}</TableCell>
                           <TableCell className="text-xs">{material.uploadedAt}</TableCell>
                           <TableCell className="text-right">
                             <Button variant="ghost" size="icon" onClick={() => deleteMaterial.mutate(material.id)}>
                               <Trash2 className="size-4 text-destructive" />
                             </Button>
                           </TableCell>
                         </TableRow>
                       );
                     }) : (
                       <TableRow>
                         <TableCell colSpan={4} className="py-10 text-center text-sm text-muted-foreground">
                           No materials uploaded yet.
                         </TableCell>
                       </TableRow>
                     )}
                   </TableBody>
                 </Table>
               </Card>
             </div>

             <Card className="institution-panel border-dashed">
               <CardContent className="grid gap-6 p-6 lg:grid-cols-2">
                 <div className="space-y-4">
                   <div className="flex items-center gap-3">
                     <ImageIcon className="size-8 text-blue-500" />
                     <div>
                       <h3 className="font-bold">Upload Routine Image</h3>
                       <p className="text-xs text-muted-foreground">Choose a local JPG, PNG, WEBP, GIF, or SVG file.</p>
                     </div>
                   </div>
                   <div className="flex flex-col gap-2 sm:flex-row">
                     <Input ref={routineFileInputRef} type="file" accept="image/*" />
                     <Button onClick={handleRoutineImageFileUpload} disabled={updateRoutineImage.isPending}>
                       Upload
                     </Button>
                   </div>
                 </div>

                 <div className="space-y-4">
                   <div>
                     <h3 className="font-bold">Use Image Link</h3>
                     <p className="text-xs text-muted-foreground">
                       Use a direct image URL. ImgBB works when the link starts with https://i.ibb.co/ and points to the file, not the ImgBB page.
                     </p>
                   </div>
                   <div className="flex flex-col gap-2 sm:flex-row">
                     <Input ref={imageInputRef} defaultValue={data?.routineImageUrl} placeholder="https://i.ibb.co/.../routine.png" />
                     <Button onClick={handleRoutineImageUrlSave} disabled={updateRoutineImage.isPending}>
                       Save Link
                     </Button>
                   </div>
                 </div>
               </CardContent>
             </Card>
          </TabsContent>

          <TabsContent value="notices" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="grid gap-6 lg:grid-cols-12">
              <Card className="institution-panel lg:col-span-4">
                <CardHeader className="border-b bg-muted/30">
                  <CardTitle className="text-lg">Publish Notice</CardTitle>
                  <CardDescription>Post an announcement that students will see on the dashboard.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase">Notice Title</Label>
                    <Input placeholder="e.g. CSE seminar update" value={newNotice.title} onChange={e => setNewNotice({...newNotice, title: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase">Message</Label>
                    <Textarea
                      className="min-h-32 resize-none"
                      placeholder="Write the notice students need to see..."
                      value={newNotice.message}
                      onChange={e => setNewNotice({...newNotice, message: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase">Priority</Label>
                    <select className={selectClassName} value={newNotice.priority} onChange={e => setNewNotice({...newNotice, priority: e.target.value as NoticeItem["priority"]})}>
                      <option value="normal">Normal</option>
                      <option value="important">Important</option>
                      <option value="urgent">Urgent</option>
                    </select>
                  </div>
                  <Button className="w-full gap-2" onClick={handleAddNotice} disabled={addNotice.isPending}>
                    <BellPlus className="size-4" />
                    {addNotice.isPending ? "Publishing..." : "Publish Notice"}
                  </Button>
                </CardContent>
              </Card>

              <Card className="institution-panel lg:col-span-8 overflow-hidden">
                <CardHeader className="border-b bg-muted/30">
                  <CardTitle className="text-lg">Dashboard Notices</CardTitle>
                  <CardDescription>{notices.length} active notices visible on the student dashboard.</CardDescription>
                </CardHeader>
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow>
                      <TableHead>Notice</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Published</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {notices.length ? notices.map(notice => (
                      <TableRow key={notice.id}>
                        <TableCell>
                          <div className="font-medium">{notice.title}</div>
                          <div className="line-clamp-2 text-xs text-muted-foreground">{notice.message}</div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={notice.priority === "urgent" ? "destructive" : notice.priority === "important" ? "default" : "outline"}>
                            {notice.priority}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-xs">{new Date(notice.publishedAt).toLocaleString()}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" onClick={() => deleteNotice.mutate(notice.id)}>
                            <Trash2 className="size-4 text-destructive" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    )) : (
                      <TableRow>
                        <TableCell colSpan={4} className="py-10 text-center text-sm text-muted-foreground">
                          No dashboard notices published yet.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="theme" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="institution-panel">
                <CardHeader>
                  <CardTitle className="text-lg">Display Mode</CardTitle>
                  <CardDescription>Choose the portal brightness for this browser.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-3 sm:grid-cols-2">
                  {modes.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Button
                        key={item.id}
                        variant={mode === item.id ? "default" : "outline"}
                        className="h-16 justify-start gap-3"
                        onClick={() => setMode(item.id)}
                      >
                        <Icon className="size-5" />
                        <span>{item.label}</span>
                        {mode === item.id && <Check className="ml-auto size-4" />}
                      </Button>
                    );
                  })}
                </CardContent>
              </Card>

              <Card className="institution-panel">
                <CardHeader>
                  <CardTitle className="text-lg">Accent Color</CardTitle>
                  <CardDescription>Set the primary color used by navigation, buttons, and highlights.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-3 sm:grid-cols-2">
                  {palettes.map((item) => (
                    <Button
                      key={item.id}
                      variant={palette === item.id ? "default" : "outline"}
                      className="h-16 justify-start gap-3"
                      onClick={() => setPalette(item.id)}
                    >
                      <span className={`h-5 w-5 rounded-full ${item.swatch}`} />
                      <span>{item.label}</span>
                      {palette === item.id && <Check className="ml-auto size-4" />}
                    </Button>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
