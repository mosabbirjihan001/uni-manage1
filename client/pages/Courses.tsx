import { useQuery } from "@tanstack/react-query";
import { UniversityDataResponse } from "@shared/api";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Image as ImageIcon, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function Courses() {
  const { data, isLoading } = useQuery<UniversityDataResponse>({
    queryKey: ["university-data"],
    queryFn: async () => {
      const response = await fetch("/api/university-data");
      if (!response.ok) throw new Error("Failed to fetch data");
      return response.json();
    },
  });

  const handleDownload = (material: { title: string; url: string; type: string }) => {
    try {
      // Simulate real download behavior
      const link = document.createElement("a");
      link.href = material.url;
      link.download = `${material.title}.${material.type === 'pdf' ? 'pdf' : 'png'}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success(`Started downloading: ${material.title}`);
    } catch (err) {
      toast.error("Download failed. Please try again later.");
    }
  };

  if (isLoading) return <Layout title="Courses"><div className="animate-pulse h-64 bg-muted rounded-xl" /></Layout>;

  return (
    <Layout title="Course Materials">
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">University Course Catalog</h1>
            <p className="text-muted-foreground mt-1">Access lecture notes, diagrams, and study resources for each subject.</p>
          </div>
          <Badge className="bg-primary/10 text-primary border-primary/20 py-1.5 px-4 font-bold">
            {data?.courses.length || 0} ACTIVE SUBJECTS
          </Badge>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data?.courses.map((course) => {
            const courseMaterials = data.materials.filter(m => m.courseId === course.id);
            return (
              <Card key={course.id} className="flex flex-col border-slate-200 hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-3 bg-slate-50/50">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="font-mono text-[10px] border-slate-300 bg-white">{course.code}</Badge>
                    <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{course.department}</span>
                  </div>
                  <CardTitle className="text-xl text-slate-900">{course.name}</CardTitle>
                  <CardDescription className="text-xs font-medium">{course.teacher}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-4 pt-6">
                  <div className="space-y-3">
                    <h4 className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Course Resources</h4>
                    {courseMaterials.length > 0 ? (
                      <div className="space-y-2">
                        {courseMaterials.map((material) => (
                          <div key={material.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100 group hover:border-primary/30 hover:bg-white transition-all">
                            <div className="flex items-center gap-3">
                              <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${material.type === 'pdf' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'}`}>
                                {material.type === 'pdf' ? <FileText className="h-4 w-4" /> : <ImageIcon className="h-4 w-4" />}
                              </div>
                              <div className="flex flex-col overflow-hidden">
                                <span className="text-sm font-bold leading-none truncate max-w-[120px]">{material.title}</span>
                                <span className="text-[9px] text-muted-foreground mt-1 font-medium uppercase">{material.type} • {material.uploadedAt}</span>
                              </div>
                            </div>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 rounded-full hover:bg-primary hover:text-white transition-colors"
                              onClick={() => handleDownload(material)}
                            >
                              <Download className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="py-8 text-center bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
                         <p className="text-[10px] text-slate-400 font-medium italic">Resources pending upload by admin</p>
                      </div>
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
