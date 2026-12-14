import * as Yup from "yup";

// قواعد كلمة المرور
const passwordRules = Yup.string()
  .required("Password is required")
  .min(8, "Password must be at least 8 characters")
  .matches(/[A-Z]/, "Must contain at least one uppercase letter")
  .matches(/[a-z]/, "Must contain at least one lowercase letter")
  .matches(/[0-9]/, "Must contain at least one number")
  .matches(
    /[@$!%*?&]/,
    "Must contain at least one special character (@$!%*?&)",
  );

// التحقق من البريد الإلكتروني
const emailRules = Yup.string()
  .required("Email is required")
  .email("Please enter a valid email");

// 1. Register Validation
export const registerSchema = Yup.object({
  name: Yup.string()
    .required("Full name is required")
    .min(3, "Name must be at least 3 characters"),

  email: emailRules,

  password: passwordRules,

  confirmPassword: Yup.string()
    .required("Please confirm your password")
    .oneOf([Yup.ref("password")], "Passwords must match"),
});

// 2. Login Validation
export const loginSchema = Yup.object({
  email: emailRules,

  password: Yup.string().required("Password is required"),
});

// 3. Forgot Password Validation
export const forgotPasswordSchema = Yup.object({
  email: emailRules,
});

// 4. OTP Validation
export const otpSchema = Yup.object({
  otp: Yup.string()
    .required("OTP is required")
    .matches(/^\d{4}$/, "OTP must be exactly 4 digits"),
});

// 5. Reset Password Validation
export const resetPasswordSchema = Yup.object({
  email: emailRules,

  otp: Yup.string()
    .required("OTP is required")
    .matches(/^\d{4}$/, "OTP must be exactly 4 digits"),

  newPassword: passwordRules,

  confirmNewPassword: Yup.string()
    .required("Please confirm your new password")
    .oneOf([Yup.ref("newPassword")], "Passwords must match"),
});
