// // const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

// // // Store token in memory (or localStorage in your own environment)
// // let authToken: string | null = null

// // export const setToken = (token: string) => { authToken = token }
// // export const getToken = () => authToken
// // export const clearToken = () => { authToken = null }

// // export async function apiPost(endpoint: string, body: object) {
// //   const res = await fetch(`${BASE_URL}${endpoint}`, {
// //     method: "POST",
// //     headers: { "Content-Type": "application/json" },
// //     body: JSON.stringify(body),
// //   })
// //   const data = await res.json()
// //   if (!res.ok) throw new Error(data.detail || "Request failed")
// //   return data
// // }

// // export async function apiGet(endpoint: string) {
// //   const res = await fetch(`${BASE_URL}${endpoint}?token=${authToken}`, {
// //     headers: { "Content-Type": "application/json" },
// //   })
// //   const data = await res.json()
// //   if (!res.ok) throw new Error(data.detail || "Request failed")
// //   return data
// // }


// // @/lib/api.ts
// const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// let authToken: string | null = null;

// export const setToken = (token: string) => {
//   authToken = token;
//   localStorage.setItem("authToken", token); // persist
// };

// export const getToken = () => {
//   if (!authToken) {
//     authToken = localStorage.getItem("authToken");
//   }
//   return authToken;
// };

// export const clearToken = () => {
//   authToken = null;
//   localStorage.removeItem("authToken");
// };

// // Improved version
// export async function apiRequest(
//   endpoint: string,
//   options: RequestInit = {}
// ) {
//   const token = getToken();

//   const headers: HeadersInit = {
//     "Content-Type": "application/json",
//   };

//   if (token) {
//     headers.Authorization = `Bearer ${token}`;   // Better than query param
//   }

//   const res = await fetch(`${BASE_URL}${endpoint}`, {
//     ...options,
//     headers,
//   });

//   const data = await res.json().catch(() => ({}));

//   if (!res.ok) {
//     throw new Error(data.detail || data.message || "Request failed");
//   }

//   return data;
// }

// export const apiGet = (endpoint: string) => apiRequest(endpoint, { method: "GET" });
// export const apiPost = (endpoint: string, body: object) =>
//   apiRequest(endpoint, { method: "POST", body: JSON.stringify(body) });
// frontend/lib/api.ts
// frontend/lib/api.ts
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export const apiRequest = async (
  endpoint: string,
  options: RequestInit = {}
) => {
  const token = localStorage.getItem("authToken");

  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.detail || data.message || "Request failed");
  }

  return data;
};

export const apiPost = (endpoint: string, body: object) =>
  apiRequest(endpoint, { method: "POST", body: JSON.stringify(body) });

export const apiGet = (endpoint: string) =>
  apiRequest(endpoint, { method: "GET" });

// Token helpers
export const setToken = (token: string) => {
  localStorage.setItem("authToken", token);
};

export const getToken = () => localStorage.getItem("authToken");
export const clearToken = () => localStorage.removeItem("authToken");