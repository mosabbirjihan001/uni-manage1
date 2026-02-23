import { Layout } from "@/components/Layout";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { UniversityDataResponse, Course, Material } from "@shared/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, FileUp, ImageIcon, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Admin() {
  const queryClient = useQueryClient();
  const [newCourseName, setNewCourseName] = useState("");
  const [newCourseCode, setNewCourseCode] = useState("");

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
    // Mocking add course
    toast.success(`Course ${newCourseName} added successfully`);
    setNewCourseName("");
    setNewCourseCode("");
  };

  const handleUploadMaterial = (type: "pdf" | "image") => {
    // Mocking upload
    toast.success(`${type.toUpperCase()} uploaded successfully`);
  };

  if (isLoading) return <Layout title="Admin Management"><div className="animate-pulse h-64 bg-muted rounded-xl" /></Layout>;

  return (
    <Layout title="Admin Management">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">University Management</h1>
          <p className="text-muted-foreground mt-1">Configure courses, materials, and schedules.</p>
        </div>

        <Tabs defaultValue="courses" className="space-y-6">
          <TabsList>
            <TabsTrigger value="courses">Course Catalog</TabsTrigger>
            <TabsTrigger value="materials">Study Materials</TabsTrigger>
            <TabsTrigger value="notifications">Broadcasting</TabsTrigger>
          </TabsList>

          <TabsContent value="courses" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="lg:col-span-1">
                <CardHeader>
                  <CardTitle>Add New Course</CardTitle>
                  <CardDescription>Register a new course in the system.</CardDescription>
                </CardHeader>
                <form onSubmit={handleAddCourse}>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Course Name</Label>
                      <Input id="name" placeholder="e.g. Advanced Networking" value={newCourseName} onChange={(e) => setNewCourseName(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="code">Course Code</Label>
                      <Input id="code" placeholder="e.g. CSE405" value={newCourseCode} onChange={(e) => setNewCourseCode(e.target.value)} />
                    </div>
                  </CardContent>
                  <CardFooter className="pt-4 border-t px-6 py-4 flex justify-end">
                    <Button type="submit"><Plus className="size-4 mr-2" />Add Course</Button>
                  </CardFooter>
                </form>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Existing Courses</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Code</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data?.courses.map((course) => (
                        <TableRow key={course.id}>
                          <TableCell className="font-mono">{course.code}</TableCell>
                          <TableCell className="font-medium">{course.name}</TableCell>
                          <TableCell>{course.department}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon" className="text-destructive">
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

          <TabsContent value="materials" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="flex flex-col items-center justify-center p-12 border-dashed border-2 bg-muted/20 hover:bg-muted/30 transition-colors cursor-pointer" onClick={() => handleUploadMaterial('pdf')}>
                <FileUp className="size-12 text-muted-foreground mb-4" />
                <h3 className="font-semibold text-lg">Upload PDF Documents</h3>
                <p className="text-sm text-muted-foreground mt-2 text-center max-w-xs">Upload course syllabus, lecture notes, or reference materials.</p>
              </Card>
              <Card className="flex flex-col items-center justify-center p-12 border-dashed border-2 bg-muted/20 hover:bg-muted/30 transition-colors cursor-pointer" onClick={() => handleUploadMaterial('image')}>
                <ImageIcon className="size-12 text-muted-foreground mb-4" />
                <h3 className="font-semibold text-lg">Upload Course Pictures</h3>
                <p className="text-sm text-muted-foreground mt-2 text-center max-w-xs">Upload diagrams, lecture whiteboard captures, or campus events.</p>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Send Notification</CardTitle>
                <CardDescription>Push a message to all students and faculty.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="e.g. Exam Rescheduled" />
                </div>
                <div className="space-y-2">
                   <Label htmlFor="message">Message Content</Label>
                   <textarea id="message" className="w-full min-h-[100px] p-3 border rounded-md text-sm" placeholder="Details about the update..." />
                </div>
                <Button className="w-full h-12 text-lg">Broadcast Notification</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}

const CardFooter = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={className}>{children}</div>
);
