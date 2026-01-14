import { createContext, useContext, useState } from "react";
import api from "../api/axios";
import socket from "../socket";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // 🔐 LOGIN
  const login = async (data) => {
    const res = await api.post("/auth/login", data);

    // 🔴 IMPORTANT:
    // Backend MUST send userId for socket registration
    // example: res.json({ userId: user._id })
    const userId = res.data.userId;

    if (!userId) {
      throw new Error("userId missing from login response");
    }

    setUser({
      userId,
      email: data.email,
    });

    // socket register
    socket.emit("register", userId);
  };

  // 📝 REGISTER
  const register = async (data) => {
    await api.post("/auth/register", data);
  };

  // 🚪 LOGOUT
  const logout = async () => {
    try {
      await api.post("/auth/logout"); // optional (if exists)
    } catch (e) {
      // ignore
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
