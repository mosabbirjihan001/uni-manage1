import { useQuery } from "@tanstack/react-query";
import { UniversityDataResponse } from "@shared/api";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, FileText, Megaphone, Users } from "lucide-react";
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
  const totalMaterials = data?.materials.length || 0;
  const totalFaculty = new Set(data?.courses.map((course) => course.teacher)).size;
  const notices = [...(data?.notices || [])].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 4);

  return (
    <Layout title="Dashboard">
      <div className="flex flex-col gap-8">
        <div className="institution-panel overflow-hidden rounded-lg">
          <div className="grid gap-6 bg-slate-950 px-6 py-8 text-white md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="section-heading text-slate-400">Academic Operations Portal</p>
              <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
                Welcome back, {user?.name || "Student"}
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                A consolidated view of classes, faculty schedules, exams, and uploaded course resources.
              </p>
            </div>
            <div className="rounded-md border border-white/10 bg-white/10 px-4 py-3 text-right">
              <p className="text-xs uppercase tracking-widest text-slate-300">Today</p>
              <p className="mt-1 text-lg font-bold">{today}</p>
            </div>
          </div>
        </div>

        <Card className="institution-panel overflow-hidden">
          <CardHeader className="border-b bg-card">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Megaphone className="h-5 w-5 text-primary" />
                  CSE Notice Board
                </CardTitle>
                <CardDescription>Latest announcements published by the admin office.</CardDescription>
              </div>
              <Badge variant="outline">{notices.length} active</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {notices.length ? (
              <div className="divide-y">
                {notices.map((notice) => (
                  <div key={notice.id} className="grid gap-3 p-4 sm:grid-cols-[1fr_auto] sm:items-start">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold">{notice.title}</h3>
                        <Badge variant={notice.priority === "urgent" ? "destructive" : notice.priority === "important" ? "default" : "secondary"}>
                          {notice.priority}
                        </Badge>
                      </div>
                      <p className="text-sm leading-6 text-muted-foreground">{notice.message}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {new Date(notice.publishedAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-sm text-muted-foreground">No notices have been published yet.</div>
            )}
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="metric-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Courses Enrolled</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data?.courses.length || 0}</div>
              <p className="text-xs text-muted-foreground">Active subjects in the catalog</p>
            </CardContent>
          </Card>
          <Card className="metric-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Classes Today</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{todaySchedule.length}</div>
              <p className="text-xs text-muted-foreground">Scheduled for {today}</p>
            </CardContent>
          </Card>
          <Card className="metric-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Faculty Assigned</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalFaculty}</div>
              <p className="text-xs text-muted-foreground">Teachers linked to active courses</p>
            </CardContent>
          </Card>
          <Card className="metric-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Uploaded Resources</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalMaterials}</div>
              <p className="text-xs text-muted-foreground">PDF and image materials</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Card className="institution-panel col-span-4">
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
          <Card className="institution-panel col-span-3">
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

