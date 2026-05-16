import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { User, UserRole } from "@shared/api";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (data: { email: string; password: string; role: UserRole }) => Promise<boolean>;
  register: (data: { name: string; email: string; password: string; department: string; batch: string }) => Promise<boolean>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
  deleteAccount: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const USERS_KEY = "uniManageUsers";
const USER_KEY = "user";

type StoredUser = User & { password: string };

const getStoredUsers = (): StoredUser[] => {
  const saved = localStorage.getItem(USERS_KEY);
  const users = saved ? JSON.parse(saved) as StoredUser[] : [];
  const deploySafeUsers = users.filter((account) => account.role !== "admin");

  if (deploySafeUsers.length !== users.length) {
    localStorage.setItem(USERS_KEY, JSON.stringify(deploySafeUsers));
  }

  return deploySafeUsers;
};

const saveStoredUsers = (users: StoredUser[]) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

const publicUser = ({ password: _password, ...user }: StoredUser): User => user;

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getStoredUsers();
    const storedUser = localStorage.getItem(USER_KEY);
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser) as User;
      if (parsedUser.role === "admin" && parsedUser.id !== "admin") {
        localStorage.removeItem(USER_KEY);
      } else {
        setUser(parsedUser);
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (data: { email: string; password: string; role: UserRole }) => {
    if (data.role === "admin") {
      const response = await fetch("/api/auth/admin-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.email.trim(), password: data.password }),
      });

      if (!response.ok) {
        toast.error("Invalid email or password");
        return false;
      }

      const { user: adminUser } = await response.json();
      setUser(adminUser);
      localStorage.setItem(USER_KEY, JSON.stringify(adminUser));
      toast.success(`Welcome ${adminUser.name}!`);
      navigate("/");
      return true;
    }

    const users = getStoredUsers();
    const account = users.find((storedUser) => storedUser.email.toLowerCase() === data.email.toLowerCase());

    if (!account || account.password !== data.password) {
      toast.error("Invalid email or password");
      return false;
    }

    const nextUser = publicUser(account);
    setUser(nextUser);
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    toast.success(`Welcome ${nextUser.name}!`);
    navigate("/");
    return true;
  };

  const register = async (data: { name: string; email: string; password: string; department: string; batch: string }) => {
    const users = getStoredUsers();
    const normalizedEmail = data.email.trim().toLowerCase();

    if (users.some((storedUser) => storedUser.email.toLowerCase() === normalizedEmail)) {
      toast.error("An account already exists with this email");
      return false;
    }

    const account: StoredUser = {
      id: Math.random().toString(36).substr(2, 9),
      name: data.name.trim(),
      email: normalizedEmail,
      password: data.password,
      role: "student",
      department: data.department.trim(),
      batch: data.batch.trim(),
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${data.name}`
    };

    const nextUsers = [account, ...users];
    saveStoredUsers(nextUsers);

    const nextUser = publicUser(account);
    setUser(nextUser);
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    toast.success(`Account created for ${account.name}`);
    navigate("/");
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(USER_KEY);
    navigate("/login");
  };

  const updateUser = (data: Partial<User>) => {
    if (!user) return;
    const newUser = { ...user, ...data };
    const users = getStoredUsers().map((storedUser) =>
      storedUser.id === user.id ? { ...storedUser, ...data } : storedUser
    );
    saveStoredUsers(users);
    setUser(newUser);
    localStorage.setItem(USER_KEY, JSON.stringify(newUser));
  };

  const deleteAccount = () => {
    if (!user) return;
    saveStoredUsers(getStoredUsers().filter((storedUser) => storedUser.id !== user.id));
    toast.success("Account deleted");
    logout();
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, updateUser, deleteAccount }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
