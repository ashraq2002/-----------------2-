import { createContext, useContext, useState, useEffect } from "react";
import { apiService } from "../services/api";
const AuthContext = createContext(void 0);
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("amlak_token"));
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem("amlak_token");
      if (storedToken) {
        try {
          const res = await apiService.getMe();
          setUser(res.user);
        } catch (err) {
          console.error("Failed to verify token:", err);
          localStorage.removeItem("amlak_token");
          setToken(null);
          setUser(null);
        }
      } else {
        setUser(null);
        setToken(null);
      }
      setIsLoading(false);
    };
    initAuth();
  }, []);
  const login = async (credentials) => {
    setIsLoading(true);
    try {
      const res = await apiService.login(credentials);
      localStorage.setItem("amlak_token", res.token);
      setToken(res.token);
      setUser(res.user);
      return res.user;
    } finally {
      setIsLoading(false);
    }
  };
  const register = async (data) => {
    setIsLoading(true);
    try {
      const res = await apiService.register(data);
      localStorage.setItem("amlak_token", res.token);
      setToken(res.token);
      setUser(res.user);
    } finally {
      setIsLoading(false);
    }
  };
  const demoSwitch = async (role) => {
    setIsLoading(true);
    try {
      const res = await apiService.demoLogin(role);
      localStorage.setItem("amlak_token", res.token);
      setToken(res.token);
      setUser(res.user);
    } finally {
      setIsLoading(false);
    }
  };
  const logout = () => {
    localStorage.removeItem("amlak_token");
    setToken(null);
    setUser(null);
  };
  return <AuthContext.Provider value={{ user, token, isLoading, login, register, demoSwitch, logout, setUser }}>
      {children}
    </AuthContext.Provider>;
};
const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
export {
  AuthProvider,
  useAuth
};
