import { Layout } from "@/components/Layout";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { UniversityDataResponse, Course, ScheduleItem, ExamItem, Material } from "@shared/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Check, FileText, FileUp, ImageIcon, Moon, Sun, Trash2 } from "lucide-react";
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

  // Form states
  const [newCourse, setNewCourse] = useState({ name: "", code: "", department: "CSE", teacher: "", color: "#3B82F6" });
  const [newSchedule, setNewSchedule] = useState({ day: "Monday", startTime: "09:00", endTime: "10:30", courseId: "", room: "", type: "lecture" });
  const [newExam, setNewExam] = useState({ date: "", time: "", courseId: "", room: "", type: "midterm" });
  const [newMaterial, setNewMaterial] = useState<{ courseId: string; title: string; type: "pdf" | "image" }>({ courseId: "", title: "", type: "pdf" });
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
            <TabsTrigger value="theme" className="rounded-lg px-6 py-2">Theme</TabsTrigger>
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
                  <Button className="w-full" onClick={handleAddCourse}>Add Course</Button>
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
                  <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase">Room</Label>
                    <Input placeholder="LT-101 / Lab-3" value={newSchedule.room} onChange={e => setNewSchedule({...newSchedule, room: e.target.value})} />
                  </div>
                  <Button className="w-full" onClick={handleAddSchedule}>Add to Routine</Button>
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
                      <select className="w-full h-10 border rounded-md px-3 text-sm" value={newExam.type} onChange={e => setNewExam({...newExam, type: e.target.value as any})}>
                        <option value="midterm">Midterm</option>
                        <option value="final">Final</option>
                        <option value="quiz">Quiz</option>
                      </select>
                    </div>
                  </div>
                  <Button className="w-full" onClick={handleAddExam}>Set Reminder</Button>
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
             <div className="grid gap-6 lg:grid-cols-12">
               <Card className="lg:col-span-4 border-slate-200">
                 <CardHeader className="bg-slate-50/50">
                   <CardTitle className="text-lg">Upload Course Material</CardTitle>
                   <CardDescription>PDF notes and image resources are stored as downloadable data URLs.</CardDescription>
                 </CardHeader>
                 <CardContent className="space-y-4 pt-6">
                   <div className="space-y-2">
                     <Label className="text-xs font-bold uppercase">Course</Label>
                     <select className="w-full h-10 border rounded-md px-3 text-sm" value={newMaterial.courseId} onChange={e => setNewMaterial({...newMaterial, courseId: e.target.value})}>
                       <option value="">Select Course</option>
                       {data?.courses.map(c => <option key={c.id} value={c.id}>{c.code} - {c.name}</option>)}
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

               <Card className="lg:col-span-8 overflow-hidden">
                 <Table>
                   <TableHeader className="bg-slate-50">
                     <TableRow>
                       <TableHead>Material</TableHead>
                       <TableHead>Course</TableHead>
                       <TableHead>Uploaded</TableHead>
                       <TableHead className="text-right">Actions</TableHead>
                     </TableRow>
                   </TableHeader>
                   <TableBody>
                     {data?.materials.length ? data.materials.map(material => {
                       const course = data.courses.find(c => c.id === material.courseId);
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

             <Card className="border-dashed border-2">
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

          <TabsContent value="theme" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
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

              <Card>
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
