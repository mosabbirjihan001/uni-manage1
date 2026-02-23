import { useQuery } from "@tanstack/react-query";
import { UniversityDataResponse } from "@shared/api";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Image as ImageIcon, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Courses() {
  const { data, isLoading } = useQuery<UniversityDataResponse>({
    queryKey: ["university-data"],
    queryFn: async () => {
      const response = await fetch("/api/university-data");
      if (!response.ok) throw new Error("Failed to fetch data");
      return response.json();
    },
  });

  if (isLoading) return <Layout title="Courses"><div className="animate-pulse h-64 bg-muted rounded-xl" /></Layout>;

  return (
    <Layout title="Courses">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Course Materials</h1>
          <p className="text-muted-foreground mt-1">Access lecture notes, diagrams, and study resources.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data?.courses.map((course) => {
            const courseMaterials = data.materials.filter(m => m.courseId === course.id);
            return (
              <Card key={course.id} className="flex flex-col">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="font-mono">{course.code}</Badge>
                    <span className="text-[10px] text-muted-foreground uppercase">{course.department}</span>
                  </div>
                  <CardTitle className="text-xl">{course.name}</CardTitle>
                  <CardDescription>{course.teacher}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold uppercase text-muted-foreground tracking-wider">Resources</h4>
                    {courseMaterials.length > 0 ? (
                      <div className="space-y-2">
                        {courseMaterials.map((material) => (
                          <div key={material.id} className="flex items-center justify-between p-2 rounded-md bg-muted/50 hover:bg-muted transition-colors border border-transparent hover:border-border group">
                            <div className="flex items-center gap-3">
                              {material.type === 'pdf' ? <FileText className="h-4 w-4 text-red-500" /> : <ImageIcon className="h-4 w-4 text-blue-500" />}
                              <div className="flex flex-col">
                                <span className="text-sm font-medium leading-none">{material.title}</span>
                                <span className="text-[10px] text-muted-foreground mt-1 uppercase">{material.type} • {material.uploadedAt}</span>
                              </div>
                            </div>
                            <Button variant="ghost" size="icon" className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity">
                              <Download className="h-3 w-3" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-muted-foreground italic">No materials uploaded yet.</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
