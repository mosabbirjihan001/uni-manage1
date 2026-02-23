import { useQuery } from "@tanstack/react-query";
import { UniversityDataResponse, ScheduleItem } from "@shared/api";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, User, Image as ImageIcon, Calendar } from "lucide-react";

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
        <div className="flex flex-col gap-4 animate-pulse">
          <div className="h-10 w-full bg-muted rounded-md" />
          <div className="h-64 w-full bg-muted rounded-md" />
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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">University Class Schedule</h1>
            <p className="text-muted-foreground mt-1 text-sm md:text-base">View your scheduled classes and faculty routine for the entire week.</p>
          </div>
          <Badge className="bg-primary/10 text-primary border-primary/20 py-1.5 px-4 font-bold tracking-widest uppercase">
            {data?.schedule.length || 0} TOTAL CLASSES
          </Badge>
        </div>

        <Tabs defaultValue="list" className="w-full">
          <TabsList className="bg-slate-100 p-1 rounded-xl h-11 flex gap-1 shadow-inner border border-slate-200">
            <TabsTrigger value="list" className="flex items-center gap-2 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-md">
              <Calendar className="h-4 w-4" />
              <span>Weekly List</span>
            </TabsTrigger>
            <TabsTrigger value="image" className="flex items-center gap-2 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-md">
              <ImageIcon className="h-4 w-4" />
              <span>Visual Routine</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="list" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300 pt-6">
            <Tabs defaultValue="Monday" className="w-full">
              <TabsList className="grid w-full grid-cols-5 mb-8 bg-slate-50 border p-1 rounded-xl">
                {DAYS.map((day) => (
                  <TabsTrigger key={day} value={day} className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">
                    {day.substring(0, 3)}
                  </TabsTrigger>
                ))}
              </TabsList>

              {DAYS.map((day) => (
                <TabsContent key={day} value={day} className="space-y-4">
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {getScheduleForDay(day).length > 0 ? (
                      getScheduleForDay(day).map((s) => {
                        const course = data?.courses.find(c => c.id === s.courseId);
                        return (
                          <Card key={s.id} className="overflow-hidden border-l-4 border-slate-200 hover:shadow-lg transition-all" style={{ borderLeftColor: course?.color }}>
                            <CardHeader className="pb-3 bg-slate-50/50">
                              <div className="flex items-center justify-between mb-2">
                                <Badge variant={s.type === 'lecture' ? 'secondary' : 'default'} className="text-[10px] uppercase font-bold tracking-wider rounded-full">
                                  {s.type}
                                </Badge>
                                <span className="text-[10px] font-mono font-bold text-slate-500">{course?.code}</span>
                              </div>
                              <CardTitle className="text-xl text-slate-900">{course?.name}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4 pt-6">
                              <div className="flex items-center gap-3 text-sm font-bold text-slate-700">
                                <Clock className="h-4 w-4 text-primary" />
                                <span>{s.startTime} - {s.endTime}</span>
                              </div>
                              <div className="flex items-center gap-3 text-sm text-slate-500 font-medium">
                                <MapPin className="h-4 w-4 text-slate-400" />
                                <span>{s.room || "Main LT"}</span>
                              </div>
                              <div className="flex items-center gap-3 text-sm text-slate-500 font-medium">
                                <User className="h-4 w-4 text-slate-400" />
                                <span>{course?.teacher || "Professor TBA"}</span>
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })
                    ) : (
                      <div className="col-span-full py-16 text-center border-2 border-dashed rounded-3xl bg-slate-50 border-slate-200">
                        <Calendar className="h-10 w-10 text-slate-300 mx-auto mb-4" />
                        <p className="text-slate-400 font-bold uppercase tracking-wider">No classes scheduled for {day}</p>
                      </div>
                    )}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </TabsContent>

          <TabsContent value="image" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300 pt-6">
            <Card className="overflow-hidden rounded-3xl border-slate-200 shadow-xl">
              <CardHeader className="bg-slate-50 border-b">
                 <CardTitle className="text-lg">Class Routine Image</CardTitle>
                 <CardDescription className="text-xs">Official visual schedule uploaded by university admin.</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                 {data?.routineImageUrl ? (
                    <img src={data.routineImageUrl} alt="Class Routine" className="w-full object-cover max-h-[800px]" />
                 ) : (
                    <div className="p-24 text-center text-slate-400 font-bold">
                       Routine image not yet uploaded by admin.
                    </div>
                 )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <Card className="bg-slate-900 text-white border-none shadow-xl">
             <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold uppercase tracking-wider text-slate-400">Total Credit Hours</CardTitle>
             </CardHeader>
             <CardContent>
                <div className="text-4xl font-bold">18.5 <span className="text-lg font-normal text-slate-400">HRS</span></div>
             </CardContent>
           </Card>
           <Card className="bg-primary text-white border-none shadow-xl">
             <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold uppercase tracking-wider text-primary-foreground/70">Faculty Assigned</CardTitle>
             </CardHeader>
             <CardContent>
                <div className="text-4xl font-bold">CSE <span className="text-lg font-normal text-primary-foreground/70">DEPT</span></div>
             </CardContent>
           </Card>
           <Card className="bg-white border-slate-200 shadow-xl">
             <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold uppercase tracking-wider text-slate-400">Current Semester</CardTitle>
             </CardHeader>
             <CardContent>
                <div className="text-4xl font-bold text-slate-900">SPRING <span className="text-lg font-normal text-slate-400">'24</span></div>
             </CardContent>
           </Card>
        </div>
      </div>
    </Layout>
  );
}
