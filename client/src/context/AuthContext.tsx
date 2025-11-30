import { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  isAdmin: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, phone?: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const { toast } = useToast();

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('sheliana_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem('sheliana_user');
      }
    }
  }, []);

  const login = async (email: string, password: string) => {
    // Mock login logic
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API
    
    if (password === "password" || password === "admin123") {
      const isAdmin = password === "admin123";
      const mockUser: User = {
        id: 1,
        name: "Demo User",
        email,
        phone: "0712345678",
        isAdmin
      };
      setUser(mockUser);
      localStorage.setItem('sheliana_user', JSON.stringify(mockUser));
      toast({ title: `Welcome back, ${mockUser.name}!` });
    } else {
      toast({ title: "Invalid credentials", variant: "destructive" });
      throw new Error("Invalid credentials");
    }
  };

  const register = async (name: string, email: string, password: string, phone?: string) => {
    // Mock register logic
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API
    
    const newUser: User = {
      id: Math.floor(Math.random() * 1000),
      name,
      email,
      phone,
      isAdmin: false
    };
    setUser(newUser);
    localStorage.setItem('sheliana_user', JSON.stringify(newUser));
    toast({ title: "Account created successfully!" });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sheliana_user');
    toast({ title: "Logged out successfully" });
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      register, 
      logout, 
      isAuthenticated: !!user,
      isAdmin: !!user?.isAdmin 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
