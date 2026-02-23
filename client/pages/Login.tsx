import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { GraduationCap, ShieldCheck, User, Building, Hash } from "lucide-react";
import { toast } from "sonner";

export default function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dept, setDept] = useState("");
  const [batch, setBatch] = useState("");
  const [role, setRole] = useState<"student" | "admin">("student");
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !dept || !batch || (role === "admin" && !password)) {
      toast.error("Please fill in all fields");
      return;
    }
    await login({ name, email, password, role, department: dept, batch });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground mb-4">
            <GraduationCap className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">UniManage</h1>
          <p className="text-slate-500 mt-2">University Information Management System</p>
        </div>

        <Card className="border-none shadow-xl shadow-slate-200/50 overflow-hidden">
          <CardHeader className="bg-white border-b border-slate-100">
            <CardTitle>Portal Login</CardTitle>
            <CardDescription>Enter your details to access your account</CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-6 pt-6">
              <div className="space-y-4">
                <Label>Login As</Label>
                <RadioGroup 
                  defaultValue="student" 
                  className="grid grid-cols-2 gap-4"
                  onValueChange={(v) => setRole(v as any)}
                >
                  <div>
                    <RadioGroupItem value="student" id="student" className="peer sr-only" />
                    <Label
                      htmlFor="student"
                      className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary transition-all"
                    >
                      <GraduationCap className="mb-3 h-6 w-6" />
                      Student
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="admin" id="admin" className="peer sr-only" />
                    <Label
                      htmlFor="admin"
                      className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary transition-all"
                    >
                      <ShieldCheck className="mb-3 h-6 w-6" />
                      Admin
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input id="name" placeholder="John Doe" className="pl-10" required value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email address</Label>
                  <Input id="email" type="email" placeholder="name@university.edu" required value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dept">Department</Label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input id="dept" placeholder="CSE / EEE / BBA" className="pl-10" required value={dept} onChange={(e) => setDept(e.target.value)} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="batch">Batch / Session</Label>
                  <div className="relative">
                    <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input id="batch" placeholder="e.g. 2024" className="pl-10" required value={batch} onChange={(e) => setBatch(e.target.value)} />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password {role === "admin" && <span className="text-red-500 font-bold">*</span>}</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  required={role === "admin"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                {role === "admin" && (
                  <p className="text-[10px] text-slate-400 mt-1">
                    Fixed credentials required for admin login.
                  </p>
                )}
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4 bg-slate-50 border-t border-slate-100 py-6">
              <Button type="submit" className="w-full text-lg h-12 shadow-md hover:shadow-lg transition-all">
                Sign In to Portal
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
