import { AppSidebar } from "./AppSidebar";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { ReactNode, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";
import { Bell, GraduationCap, Info } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

interface LayoutProps {
  children: ReactNode;
  title?: string;
}

const routeNames: Record<string, string> = {
  "/": "Dashboard",
  "/routine": "Class Routine",
  "/exams": "Exam Schedule",
  "/courses": "Courses",
  "/admin": "Admin Management",
  "/profile": "My Profile",
};

export function Layout({ children, title }: LayoutProps) {
  const location = useLocation();
  const { user } = useAuth();
  const currentTitle = title || routeNames[location.pathname] || "Page";

  const notifications = [
    { id: 1, title: "Exam Reminder", message: "Data Structures Midterm in 3 days.", time: "2h ago", icon: Info },
    { id: 2, title: "Course Update", message: "New material added for CSE302.", time: "5h ago", icon: GraduationCap },
    { id: 3, title: "University Event", message: "Hackathon 2024 registration open.", time: "1d ago", icon: Info },
  ];

  if (!user) return <>{children}</>;

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4 sticky top-0 z-10">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink asChild>
                  <Link to="/">UniManage</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>{currentTitle}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="ml-auto flex items-center gap-4">
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                   <Button variant="ghost" size="icon" className="relative rounded-full">
                      <Bell className="h-5 w-5" />
                      <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-destructive" />
                   </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80">
                   <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                   <DropdownMenuSeparator />
                   {notifications.map((notif) => (
                      <DropdownMenuItem key={notif.id} className="flex flex-col items-start gap-1 p-3">
                         <div className="flex items-center gap-2 w-full">
                            <notif.icon className="h-4 w-4 text-primary" />
                            <span className="font-semibold text-sm">{notif.title}</span>
                            <span className="ml-auto text-[10px] text-muted-foreground">{notif.time}</span>
                         </div>
                         <p className="text-xs text-muted-foreground line-clamp-2">{notif.message}</p>
                      </DropdownMenuItem>
                   ))}
                   <DropdownMenuSeparator />
                   <DropdownMenuItem className="justify-center text-xs text-primary font-medium p-2">
                      View all notifications
                   </DropdownMenuItem>
                </DropdownMenuContent>
             </DropdownMenu>
             <Link to="/profile">
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-medium text-sm">
                   {user.name.substring(0, 2).toUpperCase()}
                </div>
             </Link>
          </div>
        </header>
        <div className="flex-1 overflow-auto bg-background/50 p-4 md:p-8">
          <div className="mx-auto max-w-7xl">
            {children}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
