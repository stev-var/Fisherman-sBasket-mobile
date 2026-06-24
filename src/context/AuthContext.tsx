import React, { createContext, useState, useContext, ReactNode } from "react";
import { Platform } from "react-native";
import Constants from "expo-constants";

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
  checkEmailExists: (email: string) => Promise<boolean>;
  login: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; message?: string }>;
  register: (
    name: string,
    email: string,
    phone: string,
    password: string,
    confirmPassword: string
  ) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<{ success: boolean; message?: string }>;
  updateUser: (updatedFields: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEFAULT_API_BASE_URL = "http://localhost:5001/api/users";
const EXPO_API_BASE_URL = (Constants.expoConfig?.extra as any)?.API_BASE_URL;
const EMULATOR_API_BASE_URL =
  Platform.OS === "android"
    ? "http://10.0.2.2:5001/api/users"
    : DEFAULT_API_BASE_URL;
const API_BASE_URL = EXPO_API_BASE_URL || EMULATOR_API_BASE_URL;

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const checkEmailExists = async (email: string): Promise<boolean> => {
    try {
      const trimmedEmail = email.trim().toLowerCase();
      const response = await fetch(`${API_BASE_URL}/auth/check-email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmedEmail }),
      });

      const json = await response.json();
      if (!response.ok) {
        throw new Error(json?.message || "Unable to verify email");
      }

      return json?.data?.exists === true;
    } catch (error) {
      console.error("checkEmailExists error", error);
      throw error;
    }
  };

  const login = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; message?: string }> => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
      });

      const json = await response.json();
      if (!response.ok || !json?.data?.user) {
        const message = json?.message || "Login failed";
        console.error("Login failed", message);
        return { success: false, message };
      }

      const userData = json.data.user;
      setUser({
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        address: userData.address,
        deliveryArea: userData.deliveryArea,
        deliverySubArea: userData.deliverySubArea,
      });
      setToken(json.data.token);
      return { success: true };
    } catch (error) {
      console.error("login error", error);
      return {
        success: false,
        message: error instanceof Error ? error.message : "Login network error",
      };
    }
  };

  const register = async (
    name: string,
    email: string,
    phone: string,
    password: string,
    confirmPassword: string
  ): Promise<{ success: boolean; message?: string }> => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          password,
          confirmPassword,
        }),
      });

      const json = await response.json();
      if (!response.ok || !json?.data?.user) {
        const message = json?.message || "Registration failed";
        console.error("Register failed", message);
        return { success: false, message };
      }

      const userData = json.data.user;
      setUser({
        name: userData.name,
        email: userData.email,
        phone: userData.phone || phone.trim(),
        address: userData.address,
        deliveryArea: userData.deliveryArea,
        deliverySubArea: userData.deliverySubArea,
      });
      setToken(json.data.token);
      return { success: true };
    } catch (error) {
      console.error("register error", error);
      return {
        success: false,
        message:
          error instanceof Error ? error.message : "Registration network error",
      };
    }
  };

  const logout = async (): Promise<{ success: boolean; message?: string }> => {
    try {
      if (token) {
        const response = await fetch(`${API_BASE_URL}/auth/logout`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        const json = await response.json();
        if (!response.ok) {
          const message = json?.message || "Logout failed";
          console.error("Logout failed", message);
          return { success: false, message };
        }
      }

      return { success: true };
    } catch (error) {
      console.error("logout error", error);
      return {
        success: false,
        message:
          error instanceof Error ? error.message : "Logout network error",
      };
    } finally {
      setUser(null);
      setToken(null);
    }
  };

  const updateUser = (updatedFields: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...updatedFields } : null));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        checkEmailExists,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
