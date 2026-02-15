import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'student' | 'staff' | 'vp';

interface User {
  id: string;
  name: string;
  username: string;
  role: UserRole;
  rollNo?: string;
  department?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Dummy users for demo
const dummyUsers: Record<string, User & { password: string }> = {
  student: {
    id: '1',
    name: 'Arun Kumar',
    username: 'student',
    password: 'student123',
    role: 'student',
    rollNo: '21CS101',
    department: 'Computer Science',
  },
  staff: {
    id: '2',
    name: 'Dr. Priya Sharma',
    username: 'staff',
    password: 'staff123',
    role: 'staff',
    department: 'Computer Science',
  },
  vp: {
    id: '3',
    name: 'Prof. Rajesh Kumar',
    username: 'vp',
    password: 'vp123',
    role: 'vp',
    department: 'Administration',
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (username: string, password: string): Promise<boolean> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const foundUser = Object.values(dummyUsers).find(
      (u) => u.username === username && u.password === password
    );

    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      return true;
    }

    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
      }}
    >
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
