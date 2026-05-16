import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Binary, Cpu, GraduationCap, ShieldCheck, User, Building, Hash, Mail, Lock, Network } from "lucide-react";
import { toast } from "sonner";

export default function Login() {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dept, setDept] = useState("");
  const [batch, setBatch] = useState("");
  const [role, setRole] = useState<"student" | "admin">("student");
  const { login, register } = useAuth();

  const resetForm = () => {
    setName("");
    setEmail("");
    setPassword("");
    setDept("");
    setBatch("");
    setRole("student");
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error("Please enter your email and password");
      return;
    }
    await login({ email: email.trim(), password, role });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password || !dept.trim() || !batch.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    await register({ name, email, password, department: dept, batch });
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.20),transparent_28rem),linear-gradient(135deg,#f8fafc,#eef7ff_48%,#ecfdf5)] p-4 text-slate-950 md:grid md:place-items-center">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-lg border border-sky-100 bg-white shadow-2xl shadow-sky-100/70 md:grid-cols-[1fr_520px]">
        <div className="hidden border-r border-sky-100 bg-gradient-to-br from-sky-50 via-white to-emerald-50 p-10 text-slate-900 md:flex md:flex-col md:justify-between">
          <div>
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg shadow-sky-200">
              <GraduationCap className="h-8 w-8" />
            </div>
            <p className="mt-8 section-heading text-sky-700">CSE Academic Systems</p>
            <h1 className="mt-4 max-w-xl text-4xl font-bold tracking-tight">UniManage Portal</h1>
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-600">
              A structured workspace for CSE routines, notices, exams, course resources, faculty assignments, and student profile access.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-md border border-sky-100 bg-white/80 p-4 shadow-sm">
                <Cpu className="h-5 w-5 text-primary" />
                <p className="mt-3 text-sm font-semibold">Course Intelligence</p>
                <p className="mt-1 text-xs text-slate-500">Live records for routine and materials.</p>
              </div>
              <div className="rounded-md border border-emerald-100 bg-white/80 p-4 shadow-sm">
                <Network className="h-5 w-5 text-emerald-600" />
                <p className="mt-3 text-sm font-semibold">Connected Notice Board</p>
                <p className="mt-1 text-xs text-slate-500">Admin updates reach the dashboard.</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 border-t border-sky-100 pt-6 text-sm">
            <div>
              <p className="text-2xl font-bold text-primary">24/7</p>
              <p className="text-xs text-slate-500">Portal access</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">CSE</p>
              <p className="text-xs text-slate-500">Department ready</p>
            </div>
            <div>
              <p className="flex items-center gap-1 text-2xl font-bold text-primary"><Binary className="h-5 w-5" /> Live</p>
              <p className="text-xs text-slate-500">Saved records</p>
            </div>
          </div>
        </div>

        <div className="w-full p-5 sm:p-8">
          <div className="mb-8 text-center md:hidden">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground mb-4">
            <GraduationCap className="h-8 w-8" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">UniManage</h1>
            <p className="text-slate-500 mt-2">University Information Management System</p>
          </div>

        <Card className="border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden">
          <CardHeader className="bg-white border-b border-slate-100">
            <CardTitle>Portal Access</CardTitle>
            <CardDescription>Sign in or create your university account</CardDescription>
          </CardHeader>

          <Tabs value={mode} onValueChange={(value) => { setMode(value); resetForm(); }}>
            <div className="px-6 pt-6">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="register">Register</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="login" className="m-0">
              <form onSubmit={handleLogin}>
                <CardContent className="space-y-5 pt-6">
                  <div className="space-y-4">
                    <Label>Login As</Label>
                    <RadioGroup value={role} className="grid grid-cols-2 gap-4" onValueChange={(value) => setRole(value as "student" | "admin")}>
                      <div>
                        <RadioGroupItem value="student" id="login-student" className="peer sr-only" />
                        <Label htmlFor="login-student" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary transition-all">
                          <GraduationCap className="mb-3 h-6 w-6" />
                          Student
                        </Label>
                      </div>
                      <div>
                        <RadioGroupItem value="admin" id="login-admin" className="peer sr-only" />
                        <Label htmlFor="login-admin" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary transition-all">
                          <ShieldCheck className="mb-3 h-6 w-6" />
                          Admin
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-email">Email address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <Input id="login-email" type="text" inputMode="email" placeholder="name@university.edu" className="pl-10" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <Input id="login-password" type="password" placeholder="Enter password" className="pl-10" value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-slate-50 border-t border-slate-100 py-6">
                  <Button type="submit" className="w-full text-lg h-12 shadow-md hover:shadow-lg transition-all">
                    Sign In
                  </Button>
                </CardFooter>
              </form>
            </TabsContent>

            <TabsContent value="register" className="m-0">
              <form onSubmit={handleRegister}>
                <CardContent className="space-y-6 pt-6">
                  <div className="rounded-md border border-slate-200 bg-slate-50 p-3 text-xs text-slate-500">
                    Student registration only. Admin access is assigned by the university.
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input id="name" placeholder="John Doe" className="pl-10" value={name} onChange={(e) => setName(e.target.value)} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email address</Label>
                      <Input id="email" type="text" inputMode="email" placeholder="name@university.edu" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="dept">Department</Label>
                      <div className="relative">
                        <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input id="dept" placeholder="CSE / EEE / BBA" className="pl-10" value={dept} onChange={(e) => setDept(e.target.value)} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="batch">Batch / Session</Label>
                      <div className="relative">
                        <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input id="batch" placeholder="e.g. 2024" className="pl-10" value={batch} onChange={(e) => setBatch(e.target.value)} />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} />
                  </div>
                </CardContent>
                <CardFooter className="bg-slate-50 border-t border-slate-100 py-6">
                  <Button type="submit" className="w-full text-lg h-12 shadow-md hover:shadow-lg transition-all">
                    Create Account
                  </Button>
                </CardFooter>
              </form>
            </TabsContent>
          </Tabs>
        </Card>
        </div>
      </div>
    </div>
  );
}
