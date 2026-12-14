import { useState } from "react";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";

import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";

import { forgotPassword } from "../../services/authService";
import { forgotPasswordSchema } from "../../utils/validationSchemas";

const ForgetPassword = () => {
  const navigate = useNavigate();

  const [apiError, setApiError] = useState("");

  const formik = useFormik({
    initialValues: {
      email: "",
    },

    validationSchema: forgotPasswordSchema,

    onSubmit: async (values, { setSubmitting }) => {
      setApiError("");

      try {
        const response = await forgotPassword(values.email);

        navigate("/reset-password", {
          state: {
            email: values.email,
            message: response.message,
          },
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
        <h2 className="text-2xl font-bold text-text-primary">
          Forgot Password?
        </h2>

        <p className="mt-2 text-sm text-text-secondary">
          Enter your email address and we'll help you reset your password.
        </p>
      </div>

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

        {apiError && (
          <p className="rounded-8 bg-danger/10 p-3 text-sm text-danger">
            {apiError}
          </p>
        )}

        <AuthButton disabled={formik.isSubmitting}>
          {formik.isSubmitting ? "Sending..." : "Send OTP"}
        </AuthButton>
      </form>

      <p className="mt-6 text-center text-sm text-text-secondary">
        Remember your password?{" "}
        <Link
          to="/login"
          className="font-semibold text-primary hover:text-primary-hover"
        >
          Back to Sign In
        </Link>
      </p>
    </div>
  );
};

export default ForgetPassword;
