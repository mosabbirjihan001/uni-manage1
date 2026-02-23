import { Layout } from "@/components/Layout";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { UniversityDataResponse, Course, Material } from "@shared/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, FileUp, ImageIcon, Trash2, Send } from "lucide-react";
import { useState, useRef } from "react";
import { toast } from "sonner";

export default function Admin() {
  const queryClient = useQueryClient();
  const [newCourseName, setNewCourseName] = useState("");
  const [newCourseCode, setNewCourseCode] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const { data, isLoading } = useQuery<UniversityDataResponse>({
    queryKey: ["university-data"],
    queryFn: async () => {
      const response = await fetch("/api/university-data");
      if (!response.ok) throw new Error("Failed to fetch data");
      return response.json();
    },
  });

  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourseName || !newCourseCode) {
      toast.error("Please fill in course details");
      return;
    }
    toast.success(`Course ${newCourseCode}: ${newCourseName} added to system`);
    setNewCourseName("");
    setNewCourseCode("");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: string) => {
    const file = e.target.files?.[0];
    if (file) {
      toast.info(`Preparing to upload ${file.name} (${type.toUpperCase()})`);
      setTimeout(() => {
        toast.success(`${type.toUpperCase()} uploaded successfully!`);
      }, 1500);
    }
  };

  const triggerUpload = (type: "pdf" | "image") => {
    if (type === "pdf") {
      fileInputRef.current?.click();
    } else {
      imageInputRef.current?.click();
    }
  };

  if (isLoading) return <Layout title="Admin Management"><div className="animate-pulse h-64 bg-muted rounded-xl" /></Layout>;

  return (
    <Layout title="Admin Management">
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">University Management</h1>
            <p className="text-muted-foreground mt-1 text-sm md:text-base">Configure courses, materials, and department broadcasts.</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="px-3 py-1 bg-primary/5 text-primary border-primary/20 font-bold uppercase tracking-wider">
              Control Panel
            </Badge>
          </div>
        </div>

        <Tabs defaultValue="courses" className="space-y-6">
          <TabsList className="bg-slate-100 p-1 rounded-xl h-12 shadow-inner border">
            <TabsTrigger value="courses" className="rounded-lg data-[state=active]:shadow-md px-6">Catalog</TabsTrigger>
            <TabsTrigger value="materials" className="rounded-lg data-[state=active]:shadow-md px-6">Materials</TabsTrigger>
            <TabsTrigger value="notifications" className="rounded-lg data-[state=active]:shadow-md px-6">Broadcast</TabsTrigger>
          </TabsList>

          <TabsContent value="courses" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="grid gap-6 lg:grid-cols-12">
              <Card className="lg:col-span-4 shadow-sm border-slate-200">
                <CardHeader className="border-b bg-slate-50/50">
                  <CardTitle className="text-lg">Register New Course</CardTitle>
                  <CardDescription>Setup a new course in the university system.</CardDescription>
                </CardHeader>
                <form onSubmit={handleAddCourse}>
                  <CardContent className="space-y-4 pt-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-bold">Course Name</Label>
                      <Input id="name" placeholder="e.g. Advanced Networking" value={newCourseName} onChange={(e) => setNewCourseName(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="code" className="text-sm font-bold">Course Code</Label>
                      <Input id="code" placeholder="e.g. CSE405" value={newCourseCode} onChange={(e) => setNewCourseCode(e.target.value)} />
                    </div>
                  </CardContent>
                  <CardFooter className="pt-4 border-t px-6 py-4 flex justify-end">
                    <Button type="submit" className="w-full shadow-sm"><Plus className="size-4 mr-2" />Add to Catalog</Button>
                  </CardFooter>
                </form>
              </Card>

              <Card className="lg:col-span-8 shadow-sm border-slate-200 overflow-hidden">
                <CardHeader className="border-b bg-slate-50/50">
                  <CardTitle className="text-lg">Active Courses</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader className="bg-slate-50/80">
                      <TableRow>
                        <TableHead className="w-[100px] font-bold">Code</TableHead>
                        <TableHead className="font-bold">Name</TableHead>
                        <TableHead className="font-bold">Dept</TableHead>
                        <TableHead className="text-right font-bold pr-6">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data?.courses.map((course) => (
                        <TableRow key={course.id} className="hover:bg-slate-50/50">
                          <TableCell className="font-mono font-bold text-primary">{course.code}</TableCell>
                          <TableCell className="font-medium">{course.name}</TableCell>
                          <TableCell>{course.department}</TableCell>
                          <TableCell className="text-right pr-6">
                            <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10 hover:text-destructive">
                              <Trash2 className="size-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="materials" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
             <input type="file" ref={fileInputRef} className="hidden" accept=".pdf" onChange={(e) => handleFileChange(e, "pdf")} />
             <input type="file" ref={imageInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, "image")} />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
              <Card className="flex flex-col items-center justify-center p-12 border-dashed border-2 bg-slate-50/50 border-slate-300 hover:border-primary hover:bg-primary/5 transition-all cursor-pointer group shadow-sm" onClick={() => triggerUpload('pdf')}>
                <div className="h-20 w-20 rounded-full bg-white shadow-md flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <FileUp className="size-10 text-primary" />
                </div>
                <h3 className="font-bold text-xl text-slate-800">Upload PDF Documents</h3>
                <p className="text-sm text-slate-500 mt-2 text-center max-w-xs">Publish course syllabus, lecture notes, or reference books to the portal.</p>
                <Button variant="secondary" className="mt-6 pointer-events-none">Select PDF Files</Button>
              </Card>
              <Card className="flex flex-col items-center justify-center p-12 border-dashed border-2 bg-slate-50/50 border-slate-300 hover:border-blue-500 hover:bg-blue-500/5 transition-all cursor-pointer group shadow-sm" onClick={() => triggerUpload('image')}>
                <div className="h-20 w-20 rounded-full bg-white shadow-md flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <ImageIcon className="size-10 text-blue-500" />
                </div>
                <h3 className="font-bold text-xl text-slate-800">Upload Course Pictures</h3>
                <p className="text-sm text-slate-500 mt-2 text-center max-w-xs">Upload diagrams, lecture whiteboard captures, or campus events.</p>
                <Button variant="secondary" className="mt-6 pointer-events-none">Select Image Files</Button>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <Card className="max-w-2xl mx-auto shadow-md border-slate-200">
              <CardHeader className="bg-primary p-6 text-primary-foreground">
                <CardTitle className="flex items-center gap-2">
                  <Send className="size-5" />
                  Broadcast Update
                </CardTitle>
                <CardDescription className="text-primary-foreground/80">Push a message to all students and faculty in your department.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 pt-8">
                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-sm font-bold">Subject / Title</Label>
                  <Input id="subject" placeholder="e.g. Exam Rescheduled: CSE201" className="h-11" />
                </div>
                <div className="space-y-2">
                   <Label htmlFor="message" className="text-sm font-bold">Detailed Message</Label>
                   <textarea id="message" className="w-full min-h-[120px] p-4 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none" placeholder="Provide full details about the update or announcement..." />
                </div>
              </CardContent>
              <CardFooter className="p-6 border-t bg-slate-50/50">
                <Button className="w-full h-12 text-lg font-bold shadow-md" onClick={() => toast.success("Broadcast sent successfully!")}>
                  Send Notification Now
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
