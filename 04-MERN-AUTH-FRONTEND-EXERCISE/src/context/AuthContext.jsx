import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import * as authApi from "../api/authApi";
import { setUnauthorizedHandler } from "../api/axiosClient";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");
  const navigate = useNavigate();

  useEffect(() => {
    setUnauthorizedHandler((message) => {
      setUser(null);
      setStatus("guest");
      navigate("/login", {
        replace: true,
        state: { authError: message },
      });
    });

    return () => setUnauthorizedHandler(null);
  }, [navigate]);

  useEffect(() => {
    let ignore = false;

    const restoreSession = async () => {
      try {
        const res = await authApi.me({ skipAuthRedirect: true });
        if (!ignore) {
          setUser(res.data.data);
          setStatus("authenticated");
        }
      } catch {
        if (!ignore) {
          setUser(null);
          setStatus("guest");
        }
      }
    };

    restoreSession();
    return () => {
      ignore = true;
    };
  }, []);

  const register = async (payload) => {
    const res = await authApi.register(payload);
    return res.data;
  };

  const login = async (credentials) => {
    const res = await authApi.login(credentials);
    setUser(res.data.data);
    setStatus("authenticated");
    return res.data;
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch {
      // Clear local auth state even if the backend returns 401
    } finally {
      setUser(null);
      setStatus("guest");
    }
  };

  const reloadProfile = async () => {
    const res = await authApi.me();
    setUser(res.data.data);
    setStatus("authenticated");
    return res.data.data;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        status,
        register,
        login,
        logout,
        reloadProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
};
