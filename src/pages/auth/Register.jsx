import { useState } from "react";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";

import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";

import { registerUser } from "../../services/authService";
import { registerSchema } from "../../utils/validationSchemas";

const Register = () => {
  const navigate = useNavigate();

  const [apiError, setApiError] = useState("");

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },

    validationSchema: registerSchema,

    onSubmit: async (values, { setSubmitting }) => {
      setApiError("");

      try {
        const response = await registerUser(values);

        console.log("Register Success:", response);

        navigate("/verify-otp", {
          state: { email: values.email },
        });
      } catch (error) {
        setApiError(
          error.response?.data?.message ||
            "Something went wrong. Please try again.",
        );
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-text-primary">Create Account</h2>

        <p className="mt-2 text-sm text-text-secondary">
          Join Book Market and discover your next read.
        </p>
      </div>

      <form onSubmit={formik.handleSubmit} className="flex flex-col gap-4">
        <div>
          <AuthInput
            label="Full Name"
            name="name"
            placeholder="Enter your full name"
            autoComplete="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />

          {formik.touched.name && formik.errors.name && (
            <p className="mt-1 text-sm text-danger">{formik.errors.name}</p>
          )}
        </div>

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
            placeholder="Create a password"
            autoComplete="new-password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />

          {formik.touched.password && formik.errors.password && (
            <p className="mt-1 text-sm text-danger">{formik.errors.password}</p>
          )}
        </div>

        <div>
          <AuthInput
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            placeholder="Confirm your password"
            autoComplete="new-password"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />

          {formik.touched.confirmPassword && formik.errors.confirmPassword && (
            <p className="mt-1 text-sm text-danger">
              {formik.errors.confirmPassword}
            </p>
          )}
        </div>

        {apiError && (
          <p className="rounded-8 bg-danger/10 p-3 text-sm text-danger">
            {apiError}
          </p>
        )}

        <AuthButton disabled={formik.isSubmitting}>
          {formik.isSubmitting ? "Creating Account..." : "Create Account"}
        </AuthButton>
      </form>

      <p className="mt-6 text-center text-sm text-text-secondary">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-primary hover:text-primary-hover"
        >
          Sign In
        </Link>
      </p>
    </div>
  );
};

export default Register;
