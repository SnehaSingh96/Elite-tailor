import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface AdminAuthContextType {
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export const AdminAuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAdmin, setIsAdmin] = useState(() => {
    // Check for existing token on initial load
    return localStorage.getItem('adminToken') === 'dummy-token';
  });

  useEffect(() => {
    // Check for token on mount
    const token = localStorage.getItem('adminToken');
    if (token === 'dummy-token') {
      setIsAdmin(true);
    }
  }, []);

  const login = async (email: string, password: string) => {
    // Admin credentials
    if (email === 'gulshan18@gmail.com' && password === 'Inaya@18') {
      setIsAdmin(true);
      localStorage.setItem('adminToken', 'dummy-token');
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const logout = () => {
    setIsAdmin(false);
    localStorage.removeItem('adminToken');
  };

  return (
    <AdminAuthContext.Provider value={{ isAdmin, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (context === undefined) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
}; 