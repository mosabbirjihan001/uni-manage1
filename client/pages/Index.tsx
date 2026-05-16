import { useQuery } from "@tanstack/react-query";
import { UniversityDataResponse } from "@shared/api";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Calendar, Clock, GraduationCap, Users } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export default function Index() {
  const { user } = useAuth();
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
      <Layout title="Dashboard">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="animate-pulse h-32" />
          ))}
        </div>
      </Layout>
    );
  }

  const today = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date());
  const todaySchedule = data?.schedule.filter(s => s.day === today) || [];
  const upcomingExams = data?.exams.slice(0, 3) || [];

  return (
    <Layout title="Dashboard">
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.name || "Student"}!</h1>
          <p className="text-muted-foreground mt-1">
            Here's what's happening today at the university.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Courses Enrolled</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data?.courses.length || 0}</div>
              <p className="text-xs text-muted-foreground">+2 from last semester</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Classes Today</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{todaySchedule.length}</div>
              <p className="text-xs text-muted-foreground">3 lectures, 1 lab</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Upcoming Exams</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data?.exams.length || 0}</div>
              <p className="text-xs text-muted-foreground">Next one in 3 days</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">94%</div>
              <p className="text-xs text-muted-foreground">Top 10% of class</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Card className="col-span-4">
            <CardHeader>
              <CardTitle>Today's Schedule</CardTitle>
              <CardDescription>
                Your classes for {today}.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {todaySchedule.length > 0 ? (
                  todaySchedule.map((s) => {
                    const course = data?.courses.find(c => c.id === s.courseId);
                    return (
                      <div key={s.id} className="flex items-center gap-4 border-b pb-4 last:border-0 last:pb-0">
                        <div className="flex h-12 w-12 flex-col items-center justify-center rounded-lg bg-accent text-accent-foreground font-semibold">
                          <span className="text-xs">{s.startTime.split(':')[0]}</span>
                          <span className="text-[10px] uppercase font-normal">{s.startTime.split(':')[1]}</span>
                        </div>
                        <div className="flex-1 space-y-1">
                          <p className="text-sm font-medium leading-none">{course?.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {course?.teacher} • {s.room}
                          </p>
                        </div>
                        <Badge variant={s.type === 'lecture' ? 'default' : 'outline'}>
                          {s.type}
                        </Badge>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-sm text-muted-foreground">No classes today. Enjoy your day!</p>
                )}
              </div>
            </CardContent>
          </Card>
          <Card className="col-span-3">
            <CardHeader>
              <CardTitle>Exam Reminders</CardTitle>
              <CardDescription>
                Upcoming midterms and finals.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingExams.map((e) => {
                  const course = data?.courses.find(c => c.id === e.courseId);
                  return (
                    <div key={e.id} className="flex flex-col gap-1 border-l-4 pl-3 py-1" style={{ borderColor: course?.color }}>
                      <p className="text-sm font-medium">{course?.name}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{e.date}</span>
                        <span>•</span>
                        <span>{e.time}</span>
                        <span>•</span>
                        <Badge variant="secondary" className="text-[10px] py-0 h-4">
                          {e.type}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
