import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { api, setStoredToken } from "../services/api";

export const AuthContext = createContext(null);

function decodeJwtPayload(token) {
  try {
    const [, payload] = token.split(".");
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => `%${c.charCodeAt(0).toString(16).padStart(2, "0")}`)
        .join("")
    );
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("hm_token"));
  const [hostelId, setHostelId] = useState(() => localStorage.getItem("hm_hostelId") || null);
  const [hostelName, setHostelName] = useState(() => localStorage.getItem("hm_hostelName") || "Hostel HMS");
  const [admin, setAdmin] = useState(() => {
    const savedAdmin = localStorage.getItem("hm_admin");
    return savedAdmin ? JSON.parse(savedAdmin) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      setHostelId(null);
      setAdmin(null);
      setLoading(false);
      return;
    }

    const payload = decodeJwtPayload(token);
    const pHostelId = payload?.hostelId || null;

    setHostelId(pHostelId);
    setHostelName(localStorage.getItem("hm_hostelName") || "Hostel HMS");

    // We don't need full admin record client-side; token payload is enough.
    setAdmin((existing) => existing || { id: payload?.adminId || null });

    setLoading(false);
  }, [token]);

  const logout = useCallback(() => {
    setStoredToken(null);
    setToken(null);
    setHostelId(null);
    setHostelName("Hostel HMS");
    setAdmin(null);
    localStorage.removeItem("hm_hostelId");
    localStorage.removeItem("hm_hostelName");
    localStorage.removeItem("hm_admin");
  }, []);

  const login = useCallback(async (username, password) => {
    const res = await api.post("/api/auth/login", { username, password });
    const { token: jwtToken, admin: adminInfo, hostel: hostelInfo, hostelId: hId } = res.data;
    setStoredToken(jwtToken);
    setToken(jwtToken);
    setAdmin(adminInfo || { id: adminInfo?.id || null, username: adminInfo?.username || "Admin" });
    setHostelId(hId || null);
    setHostelName(hostelInfo?.name || "Hostel HMS");

    localStorage.setItem("hm_hostelId", hId || "");
    localStorage.setItem("hm_hostelName", hostelInfo?.name || "Hostel HMS");
    localStorage.setItem("hm_admin", JSON.stringify(adminInfo || { id: adminInfo?.id || null }));

    return res.data;
  }, []);

  const register = useCallback(async (payload) => {
    const res = await api.post("/api/auth/register", payload);
    const { token: jwtToken, admin: adminInfo, hostel: hostelInfo, hostelId: hId } = res.data || {};

    if (!jwtToken) {
      throw new Error("Registration failed: no token returned by server");
    }

    setStoredToken(jwtToken);
    setToken(jwtToken);
    setAdmin(adminInfo || { id: adminInfo?.id || null, username: adminInfo?.username || "Admin" });
    setHostelId(hId || null);
    setHostelName(hostelInfo?.name || "Hostel HMS");

    localStorage.setItem("hm_hostelId", hId || "");
    localStorage.setItem("hm_hostelName", hostelInfo?.name || "Hostel HMS");
    localStorage.setItem("hm_admin", JSON.stringify(adminInfo || { id: adminInfo?.id || null }));

    return res.data;
  }, []);

  const value = useMemo(
    () => ({
      token,
      hostelId,
      hostelName,
      admin,
      loading,
      login,
      register,
      logout,
      isAuthenticated: Boolean(token),
    }),
    [token, hostelId, hostelName, admin, loading, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

