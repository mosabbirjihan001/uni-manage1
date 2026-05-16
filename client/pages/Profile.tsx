import { Layout } from "@/components/Layout";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";
import { Camera, Save, ShieldAlert } from "lucide-react";
import { useRef, useState } from "react";

export default function Profile() {
  const { user, updateUser, deleteAccount } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [dept, setDept] = useState(user?.department || "");
  const [avatar, setAvatar] = useState(user?.avatar || "");
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarChange = (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Choose an image file for your avatar");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Avatar image must be 2 MB or smaller");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const nextAvatar = String(reader.result);
      setAvatar(nextAvatar);
      updateUser({ avatar: nextAvatar });
      toast.success("Avatar updated");
    };
    reader.onerror = () => toast.error("Could not read that image");
    reader.readAsDataURL(file);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    const response = await fetch("/api/profile/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, department: dept }),
    });

    if (!response.ok) {
      toast.error("Profile update failed");
      return;
    }

    updateUser({ name, email, department: dept, avatar });
    toast.success("Profile updated successfully");
  };

  return (
    <Layout title="My Profile">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="institution-panel overflow-hidden rounded-lg">
          <div className="border-b bg-slate-950 px-6 py-8 text-white">
            <p className="section-heading text-slate-400">Identity & Access</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight">Account Settings</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              Maintain your official profile information and portal identity.
            </p>
          </div>
        </div>

        <Card className="institution-panel">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Update your basic account details.</CardDescription>
          </CardHeader>
          <form onSubmit={handleUpdate}>
            <CardContent className="space-y-6">
              <div className="flex flex-col gap-5 rounded-lg border bg-slate-50/70 p-4 sm:flex-row sm:items-center">
                <Avatar className="h-24 w-24 border-4 border-white shadow-md">
                  <AvatarImage src={avatar} />
                  <AvatarFallback className="text-lg">{user?.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <p className="text-sm font-semibold">Profile photo</p>
                  <p className="text-xs text-muted-foreground">Upload a square JPG, PNG, or WEBP image up to 2 MB.</p>
                  <div className="flex flex-wrap gap-2">
                    <Input
                      ref={avatarInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(event) => handleAvatarChange(event.target.files?.[0])}
                    />
                    <Button variant="outline" type="button" onClick={() => avatarInputRef.current?.click()}>
                      <Camera className="mr-2 size-4" />
                      Change Avatar
                    </Button>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dept">Department</Label>
                  <Input id="dept" value={dept} onChange={(e) => setDept(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Account Type</Label>
                  <Input id="role" value={user?.role} disabled className="capitalize" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t px-6 py-4 flex justify-end">
              <Button type="submit">
                <Save className="mr-2 size-4" />
                Save Changes
              </Button>
            </CardFooter>
          </form>
        </Card>

        <Card className="border-destructive/20 bg-destructive/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <ShieldAlert className="size-5" />
              Danger Zone
            </CardTitle>
            <CardDescription>Actions that cannot be undone.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              variant="destructive"
              onClick={() => {
                if (window.confirm("Delete this account from this browser?")) {
                  deleteAccount();
                }
              }}
            >
              Delete Account
            </Button>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
