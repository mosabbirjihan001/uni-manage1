import { useQuery } from "@tanstack/react-query";
import { UniversityDataResponse, ExamItem } from "@shared/api";
import { Layout } from "@/components/Layout";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Calendar, AlertCircle } from "lucide-react";

export default function Exams() {
  const { data, isLoading } = useQuery<UniversityDataResponse>({
    queryKey: ["university-data"],
    queryFn: async () => {
      const response = await fetch("/api/university-data");
      if (!response.ok) throw new Error("Failed to fetch data");
      return response.json();
    },
  });

  if (isLoading) {
    return (
      <Layout title="Exam Schedule">
        <div className="flex flex-col gap-4 animate-pulse">
          <div className="h-64 w-full bg-muted rounded-md" />
        </div>
      </Layout>
    );
  }

  const exams = data?.exams.sort((a, b) => a.date.localeCompare(b.date)) || [];

  return (
    <Layout title="Exam Schedule">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Exam Schedule</h1>
          <p className="text-muted-foreground mt-1">
            Keep track of your upcoming midterms and finals.
          </p>
        </div>

        <div className="grid gap-6">
          <Card>
            <CardHeader className="bg-primary/5">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-primary" />
                <CardTitle>Important Instructions</CardTitle>
              </div>
              <CardDescription>
                Students must arrive 15 minutes before the start time. ID cards are mandatory.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Course</TableHead>
                    <TableHead>Venue</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {exams.length > 0 ? (
                    exams.map((exam) => {
                      const course = data?.courses.find(c => c.id === exam.courseId);
                      return (
                        <TableRow key={exam.id}>
                          <TableCell className="font-medium">
                            <div className="flex flex-col">
                              <span>{exam.date}</span>
                              <span className="text-xs text-muted-foreground font-normal">{exam.time}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-col">
                              <span className="font-semibold">{course?.name}</span>
                              <span className="text-xs text-muted-foreground">{course?.code}</span>
                            </div>
                          </TableCell>
                          <TableCell>{exam.room}</TableCell>
                          <TableCell>
                            <Badge variant={exam.type === 'final' ? 'destructive' : exam.type === 'midterm' ? 'default' : 'secondary'} className="capitalize">
                              {exam.type}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                             <button className="text-primary text-xs font-semibold hover:underline">Download Admit</button>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">
                        No upcoming exams found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-dashed">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Calendar className="h-4 w-4" />
                  Upcoming Preparation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Your first exam (Data Structures) is in 5 days. We recommend reviewing the lecture notes and solving previous year questions.
                </p>
              </CardContent>
            </Card>
            <Card className="border-dashed bg-muted/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                   Resource Center
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2">
                   <a href="#" className="text-sm text-primary hover:underline">Download Sample Question Paper</a>
                   <a href="#" className="text-sm text-primary hover:underline">View Syllabus</a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
