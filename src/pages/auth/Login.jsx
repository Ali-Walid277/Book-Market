import { useState } from "react";
import { useFormik } from "formik";
import { Link, useNavigate, useLocation } from "react-router-dom";

import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";

import { loginUser } from "../../services/authService";
import { loginSchema } from "../../utils/validationSchemas";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [apiError, setApiError] = useState("");

  const successMessage = location.state?.message;

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: loginSchema,

    onSubmit: async (values, { setSubmitting }) => {
      setApiError("");

      try {
        const response = await loginUser(values);

        // حفظ Access Token
        localStorage.setItem("accessToken", response.accessToken);

        // حفظ بيانات المستخدم
        localStorage.setItem("user", JSON.stringify(response.user));

        // الانتقال للصفحة الرئيسية
        navigate("/profile");
      } catch (error) {
        setApiError(
          error.response?.data?.message ||
            "Invalid email or password. Please try again.",
        );
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-text-primary">Welcome Back!</h2>

        <p className="mt-2 text-sm text-text-secondary">
          Sign in to continue to your account.
        </p>
      </div>

      {successMessage && (
        <p className="mb-4 rounded-8 bg-success/10 p-3 text-sm text-success">
          {successMessage}
        </p>
      )}

      <form onSubmit={formik.handleSubmit} className="flex flex-col gap-5">
        <div>
          <AuthInput
            label="Email Address"
            type="email"
            name="email"
            placeholder="Enter your email"
            autoComplete="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />

          {formik.touched.email && formik.errors.email && (
            <p className="mt-1 text-sm text-danger">{formik.errors.email}</p>
          )}
        </div>

        <div>
          <AuthInput
            label="Password"
            type="password"
            name="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />

          {formik.touched.password && formik.errors.password && (
            <p className="mt-1 text-sm text-danger">{formik.errors.password}</p>
          )}
        </div>

        <div className="flex justify-end">
          <Link
            to="/forget-password"
            className="text-sm font-medium text-primary hover:text-primary-hover"
          >
            Forgot Password?
          </Link>
        </div>

        {apiError && (
          <p className="rounded-8 bg-danger/10 p-3 text-sm text-danger">
            {apiError}
          </p>
        )}

        <AuthButton disabled={formik.isSubmitting}>
          {formik.isSubmitting ? "Signing In..." : "Sign In"}
        </AuthButton>
      </form>

      <p className="mt-6 text-center text-sm text-text-secondary">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="font-semibold text-primary hover:text-primary-hover"
        >
          Create Account
        </Link>
      </p>
    </div>
  );
};

export default Login;
