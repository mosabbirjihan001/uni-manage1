import { AppSidebar } from "./AppSidebar";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { ReactNode, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";
import { Bell, BookOpen, CalendarDays, Clock, GraduationCap, Info, Megaphone, Trash2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { NotificationItem } from "@shared/api";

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

const iconMap = {
  course: BookOpen,
  routine: CalendarDays,
  exam: Info,
  material: GraduationCap,
  notice: Megaphone,
  profile: GraduationCap,
  system: Info,
} satisfies Record<NotificationItem["category"], typeof Info>;

export function Layout({ children, title }: LayoutProps) {
  const location = useLocation();
  const { user } = useAuth();
  const currentTitle = title || routeNames[location.pathname] || "Page";
  const [time, setTime] = useState(new Date());
  const queryClient = useQueryClient();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const { data: notificationData } = useQuery<{ notifications: NotificationItem[] }>({
    queryKey: ["notifications"],
    queryFn: async () => {
      const response = await fetch("/api/notifications");
      if (!response.ok) throw new Error("Failed to fetch notifications");
      return response.json();
    },
    enabled: Boolean(user),
  });

  const markRead = useMutation({
    mutationFn: async (id: string) => {
      await fetch(`/api/notifications/${id}/read`, { method: "PATCH" });
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["notifications"] }),
  });

  const deleteNotification = useMutation({
    mutationFn: async (id: string) => {
      await fetch(`/api/notifications/${id}`, { method: "DELETE" });
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["notifications"] }),
  });

  if (!user) return <>{children}</>;

  const notifications = notificationData?.notifications || [];
  const unreadCount = notifications.filter((notification) => !notification.read).length;

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4 sticky top-0 z-10">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />

          <div className="flex flex-col items-start gap-0.5 mr-4 overflow-hidden max-w-[150px] md:max-w-none">
            <span className="text-sm font-bold truncate leading-none text-primary">{user.name}</span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-tight leading-none">
              {user.department} {user.batch && `• ${user.batch}`}
            </span>
          </div>

          <Separator orientation="vertical" className="hidden md:block mr-2 h-4" />

          <Breadcrumb className="hidden lg:block">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage>{currentTitle}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="ml-auto flex items-center gap-2 md:gap-4">
            <div className="hidden sm:flex items-center gap-3 px-3 py-1.5 rounded-full bg-slate-100/80 border border-slate-200 shadow-sm text-slate-700">
              <div className="flex items-center gap-1.5 border-r border-slate-200 pr-3">
                <CalendarDays className="h-3.5 w-3.5 text-primary" />
                <span className="text-xs font-medium uppercase">{time.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</span>
              </div>
              <div className="flex items-center gap-1.5 pl-1 min-w-[70px]">
                <Clock className="h-3.5 w-3.5 text-primary" />
                <span className="text-xs font-mono font-bold">{time.toLocaleTimeString("en-US", { hour12: true, hour: "2-digit", minute: "2-digit", second: "2-digit" })}</span>
              </div>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative rounded-full hover:bg-slate-100 h-9 w-9">
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[9px] font-bold text-white">
                      {unreadCount}
                    </span>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 p-0 shadow-lg border-slate-200">
                <div className="bg-primary p-3">
                  <DropdownMenuLabel className="text-primary-foreground font-bold p-0">Notification Center</DropdownMenuLabel>
                </div>
                <div className="max-h-[300px] overflow-auto">
                  {notifications.length > 0 ? notifications.map((notif) => {
                    const NotificationIcon = iconMap[notif.category];

                    return (
                      <DropdownMenuItem
                        key={notif.id}
                        className="flex flex-col items-start gap-1 p-3 border-b last:border-0 focus:bg-slate-50"
                        onSelect={(event) => event.preventDefault()}
                      >
                        <div className="flex items-center gap-2 w-full">
                          <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center">
                            <NotificationIcon className="h-3 w-3 text-primary" />
                          </div>
                          <span className="font-semibold text-sm">{notif.title}</span>
                          {!notif.read && <span className="ml-auto h-2 w-2 rounded-full bg-destructive" />}
                        </div>
                        <p className="text-xs text-muted-foreground pl-8">{notif.message}</p>
                        <div className="flex w-full items-center justify-between pl-8 pt-1">
                          <span className="text-[10px] text-muted-foreground">{new Date(notif.time).toLocaleString()}</span>
                          <div className="flex items-center gap-1">
                            {!notif.read && (
                              <Button variant="ghost" size="sm" className="h-7 px-2 text-[10px]" onClick={() => markRead.mutate(notif.id)}>
                                Mark read
                              </Button>
                            )}
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => deleteNotification.mutate(notif.id)}>
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </DropdownMenuItem>
                    );
                  }) : (
                    <div className="p-6 text-center text-sm text-muted-foreground">No notifications yet.</div>
                  )}
                </div>
                <DropdownMenuSeparator />
                <div className="p-3 text-center text-xs text-muted-foreground">Activity updates appear here automatically.</div>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link to="/profile" className="flex items-center h-9 px-1 rounded-full hover:bg-slate-100 transition-colors">
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm shadow-sm">
                {user.name.substring(0, 2).toUpperCase()}
              </div>
            </Link>
          </div>
        </header>
        <div className="flex-1 overflow-auto bg-background/50 p-4 md:p-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
