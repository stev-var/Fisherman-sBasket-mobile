import React, { createContext, useState, useContext, ReactNode } from 'react';

export interface User {
  name: string;
  email: string;
  phone: string;
  address?: string;
  deliveryArea?: string;
  deliverySubArea?: string;
}

interface AuthContextType {
  user: User | null;
  checkEmailExists: (email: string) => boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, phone: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (updatedFields: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface DbUser {
  name: string;
  email: string;
  phone: string;
  password: string;
  address?: string;
  deliveryArea?: string;
  deliverySubArea?: string;
}

// Initial mock database of registered users for demonstration/testing
const MOCK_USERS_DB: DbUser[] = [
  {
    name: 'Benny Joseph',
    email: 'benny@example.com',
    phone: '9845012345',
    password: 'password123',
    address: 'Kurisummoodu Junction, Ward 8',
    deliveryArea: 'Kanjirappally',
    deliverySubArea: 'Kurisummoodu Junction'
  },
  {
    name: 'Stephin',
    email: 'user@example.com',
    phone: '9048667052',
    password: 'password123',
    address: 'Vazhoor Road, House 24B',
    deliveryArea: 'Ponkunnam',
    deliverySubArea: 'Vazhoor Road'
  }
];

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [usersDb, setUsersDb] = useState<DbUser[]>(MOCK_USERS_DB);

  const checkEmailExists = (email: string): boolean => {
    return usersDb.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const foundUser = usersDb.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );

    if (foundUser) {
      setUser({
        name: foundUser.name,
        email: foundUser.email,
        phone: foundUser.phone,
        address: foundUser.address,
        deliveryArea: foundUser.deliveryArea,
        deliverySubArea: foundUser.deliverySubArea,
      });
      return true;
    }
    return false;
  };

  const register = async (name: string, email: string, phone: string, password: string): Promise<boolean> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Double check email uniqueness
    if (checkEmailExists(email)) {
      return false;
    }

    const newUser = { name, email: email.trim().toLowerCase(), phone, password };
    
    // Add to DB local memory
    setUsersDb((prevDb) => [...prevDb, newUser]);
    
    // Set as current logged in user
    setUser({ name, email, phone });
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const updateUser = (updatedFields: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...updatedFields } : null));
  };

  return (
    <AuthContext.Provider value={{ user, checkEmailExists, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
