import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { User, UserRole } from "@shared/api";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (data: { name: string; email: string; password?: string; role: UserRole; department: string; batch: string }) => Promise<boolean>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Fixed Admin Credentials
const ADMIN_EMAIL = "admin@university.edu";
const ADMIN_PASS = "admin123";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (data: { name: string; email: string; password?: string; role: UserRole; department: string; batch: string }) => {
    // If role is admin, check fixed credentials
    if (data.role === "admin") {
      if (data.email !== ADMIN_EMAIL || data.password !== ADMIN_PASS) {
        toast.error("Invalid Admin Credentials");
        return false;
      }
    }

    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: data.name,
      email: data.email,
      role: data.role,
      department: data.department,
      batch: data.batch,
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${data.name}`
    };

    setUser(mockUser);
    localStorage.setItem("user", JSON.stringify(mockUser));
    toast.success(`Welcome ${data.name}!`);
    navigate("/");
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    navigate("/login");
  };

  const updateUser = (data: Partial<User>) => {
    if (!user) return;
    const newUser = { ...user, ...data };
    setUser(newUser);
    localStorage.setItem("user", JSON.stringify(newUser));
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
