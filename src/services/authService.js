import axios from "axios";

// إنشاء Axios instance
const authAPI = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

authAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// 1. Register
export const registerUser = async (userData) => {
  const response = await authAPI.post("/auth/signup", userData);
  return response.data;
};

// 2. Verify OTP
export const verifyOTP = async (otpData) => {
  const response = await authAPI.post("/auth/verify-otp", otpData);
  return response.data;
};

// 3. Resend OTP
export const resendOTP = async (email) => {
  const response = await authAPI.post("/auth/resend-otp", {
    email,
  });
  return response.data;
};

// 4. Login
export const loginUser = async (loginData) => {
  const response = await authAPI.post("/auth/login", loginData);
  return response.data;
};

// 5. Forgot Password
export const forgotPassword = async (email) => {
  const response = await authAPI.post("/auth/forgot-password", {
    email,
  });
  return response.data;
};

// 6. Reset Password
export const resetPassword = async (passwordData) => {
  const response = await authAPI.post("/auth/reset-password", passwordData);
  return response.data;
};

export const getProfile = async () => {
  const response = await authAPI.get("/auth/profile");
  return response.data;
};

export default authAPI;
