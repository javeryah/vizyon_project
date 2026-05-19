const API_BASE = "http://127.0.0.1:8000";

export const apiCall = async (endpoint: string, options: RequestInit = {}) => {
  const token = localStorage.getItem("access_token");
  
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || response.statusText);
  }

  return response.json();
};

// Auth APIs
export const registerUser = (data: any) => 
  apiCall("/register", { method: "POST", body: JSON.stringify(data) });

export const loginUser = (data: any) => 
  apiCall("/login", { method: "POST", body: JSON.stringify(data) });

// Public Data
export const getUniversities = () => apiCall("/universities");
export const getPrograms = () => apiCall("/programs");
export const getScholarships = () => apiCall("/scholarships");

// Profile
export const saveProfile = (data: any) => 
  apiCall("/profile", { method: "POST", body: JSON.stringify(data) });

export const getProfile = () => apiCall("/profile");