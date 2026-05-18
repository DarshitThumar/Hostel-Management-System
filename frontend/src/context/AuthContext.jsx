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
  const [userRole, setUserRole] = useState(() => localStorage.getItem("hm_userRole") || null);
  
  const [admin, setAdmin] = useState(() => {
    const savedAdmin = localStorage.getItem("hm_admin");
    return savedAdmin ? JSON.parse(savedAdmin) : null;
  });
  
  const [student, setStudent] = useState(() => {
    const savedStudent = localStorage.getItem("hm_student");
    return savedStudent ? JSON.parse(savedStudent) : null;
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      setHostelId(null);
      setAdmin(null);
      setStudent(null);
      setUserRole(null);
      setLoading(false);
      return;
    }

    const payload = decodeJwtPayload(token);
    const pHostelId = payload?.hostelId || null;

    setHostelId(pHostelId);
    setHostelName(localStorage.getItem("hm_hostelName") || "Hostel HMS");

    if (payload?.studentId) {
      setUserRole("student");
    } else if (payload?.adminId) {
      setUserRole("admin");
    }

    setLoading(false);
  }, [token]);

  const logout = useCallback(() => {
    setStoredToken(null);
    setToken(null);
    setHostelId(null);
    setHostelName("Hostel HMS");
    setAdmin(null);
    setStudent(null);
    setUserRole(null);
    localStorage.removeItem("hm_hostelId");
    localStorage.removeItem("hm_hostelName");
    localStorage.removeItem("hm_admin");
    localStorage.removeItem("hm_student");
    localStorage.removeItem("hm_userRole");
  }, []);

  const login = useCallback(async (username, password) => {
    const res = await api.post("/api/auth/login", { username, password });
    const { token: jwtToken, admin: adminInfo, hostel: hostelInfo, hostelId: hId } = res.data;
    setStoredToken(jwtToken);
    setToken(jwtToken);
    setAdmin(adminInfo || { id: adminInfo?.id || null, username: adminInfo?.username || "Admin" });
    setHostelId(hId || null);
    setHostelName(hostelInfo?.name || "Hostel HMS");
    setUserRole("admin");

    localStorage.setItem("hm_hostelId", hId || "");
    localStorage.setItem("hm_hostelName", hostelInfo?.name || "Hostel HMS");
    localStorage.setItem("hm_admin", JSON.stringify(adminInfo || { id: adminInfo?.id || null }));
    localStorage.setItem("hm_userRole", "admin");

    return res.data;
  }, []);

  const sendStudentOtp = useCallback(async (email) => {
    const res = await api.post("/api/auth/student/send-otp", { email });
    return res.data;
  }, []);

  const studentLogin = useCallback(async (email, otp) => {
    const res = await api.post("/api/auth/student/login", { email, otp });
    const { token: jwtToken, student: studentInfo, hostel: hostelInfo } = res.data;
    setStoredToken(jwtToken);
    setToken(jwtToken);
    setStudent(studentInfo);
    setHostelId(hostelInfo?.id || null);
    setHostelName(hostelInfo?.name || "Hostel HMS");
    setUserRole("student");

    localStorage.setItem("hm_hostelId", hostelInfo?.id || "");
    localStorage.setItem("hm_hostelName", hostelInfo?.name || "Hostel HMS");
    localStorage.setItem("hm_student", JSON.stringify(studentInfo));
    localStorage.setItem("hm_userRole", "student");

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
    setUserRole("admin");

    localStorage.setItem("hm_hostelId", hId || "");
    localStorage.setItem("hm_hostelName", hostelInfo?.name || "Hostel HMS");
    localStorage.setItem("hm_admin", JSON.stringify(adminInfo || { id: adminInfo?.id || null }));
    localStorage.setItem("hm_userRole", "admin");

    return res.data;
  }, []);

  const value = useMemo(
    () => ({
      token,
      hostelId,
      hostelName,
      admin,
      student,
      userRole,
      loading,
      login,
      sendStudentOtp,
      studentLogin,
      register,
      logout,
      isAuthenticated: Boolean(token),
    }),
    [token, hostelId, hostelName, admin, student, userRole, loading, login, sendStudentOtp, studentLogin, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

