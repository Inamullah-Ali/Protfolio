import { createContext, useContext, useState, type ReactNode } from 'react';

interface AuthContextType {
  user: string | null;
  isLoggedIn: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user] = useState<string | null>(() => localStorage.getItem('uadmin'));

 

  const isLoggedIn = !!user;

  return (
    <AuthContext.Provider value={{ user, isLoggedIn }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}