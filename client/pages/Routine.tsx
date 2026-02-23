import { useQuery } from "@tanstack/react-query";
import { UniversityDataResponse, ScheduleItem } from "@shared/api";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, User } from "lucide-react";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export default function Routine() {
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
      <Layout title="Class Routine">
        <div className="flex flex-col gap-4">
          <div className="h-10 w-full bg-muted animate-pulse rounded-md" />
          <div className="h-64 w-full bg-muted animate-pulse rounded-md" />
        </div>
      </Layout>
    );
  }

  const getScheduleForDay = (day: string) => {
    return data?.schedule.filter(s => s.day === day)
      .sort((a, b) => a.startTime.localeCompare(b.startTime)) || [];
  };

  return (
    <Layout title="Class Routine">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Weekly Class Routine</h1>
          <p className="text-muted-foreground mt-1">
            View your scheduled classes for the entire week.
          </p>
        </div>

        <Tabs defaultValue="Monday" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            {DAYS.map((day) => (
              <TabsTrigger key={day} value={day}>
                {day.substring(0, 3)}
              </TabsTrigger>
            ))}
          </TabsList>

          {DAYS.map((day) => (
            <TabsContent key={day} value={day} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {getScheduleForDay(day).length > 0 ? (
                  getScheduleForDay(day).map((s) => {
                    const course = data?.courses.find(c => c.id === s.courseId);
                    return (
                      <Card key={s.id} className="overflow-hidden border-l-4" style={{ borderLeftColor: course?.color }}>
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <Badge variant={s.type === 'lecture' ? 'secondary' : 'default'} className="mb-2">
                              {s.type}
                            </Badge>
                            <span className="text-xs font-mono text-muted-foreground">{course?.code}</span>
                          </div>
                          <CardTitle className="text-lg">{course?.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex items-center gap-2 text-sm">
                            <Clock className="h-4 w-4 text-primary" />
                            <span>{s.startTime} - {s.endTime}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            <span>{s.room}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <User className="h-4 w-4" />
                            <span>{course?.teacher}</span>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })
                ) : (
                  <div className="col-span-full py-12 text-center border-2 border-dashed rounded-lg bg-background">
                    <p className="text-muted-foreground">No classes scheduled for {day}.</p>
                  </div>
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <Card className="bg-muted/30 border-none shadow-none">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Quick Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-8 text-sm">
              <div className="flex flex-col">
                <span className="text-muted-foreground font-medium">Total Credit Hours</span>
                <span className="text-xl font-bold text-primary">18.5 hrs</span>
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground font-medium">Faculty of CSE</span>
                <span className="text-xl font-bold text-primary">5 Courses</span>
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground font-medium">Room Assigned</span>
                <span className="text-xl font-bold text-primary">4 Different Labs</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
