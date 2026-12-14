import { useState } from "react";
import { useFormik } from "formik";
import { Link, useLocation, useNavigate } from "react-router-dom";

import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";

import { resetPassword } from "../../services/authService";
import { resetPasswordSchema } from "../../utils/validationSchemas";

const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;
  const successMessage = location.state?.message;

  const [apiError, setApiError] = useState("");

  const formik = useFormik({
    initialValues: {
      email: email || "",
      otp: "",
      newPassword: "",
      confirmNewPassword: "",
    },

    validationSchema: resetPasswordSchema,

    onSubmit: async (values, { setSubmitting }) => {
      setApiError("");

      try {
        const response = await resetPassword(values);

        navigate("/login", {
          state: {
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

  const handleOTPChange = (event) => {
    const value = event.target.value.replace(/\D/g, "").slice(0, 4);
    formik.setFieldValue("otp", value);
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-text-primary">Reset Password</h2>

        <p className="mt-2 text-sm text-text-secondary">
          Enter the verification code sent to your email and create a new
          password.
        </p>

        {email && (
          <p className="mt-2 text-sm font-medium text-primary">{email}</p>
        )}

        {successMessage && (
          <p className="mt-3 rounded-8 bg-success/10 p-3 text-sm text-success">
            {successMessage}
          </p>
        )}
      </div>

      {!email && (
        <p className="mb-4 rounded-8 bg-danger/10 p-3 text-sm text-danger">
          Email address is missing. Please request a password reset again.
        </p>
      )}

      <form onSubmit={formik.handleSubmit} className="flex flex-col gap-5">
        <div>
          <AuthInput
            label="Verification Code"
            name="otp"
            placeholder="Enter your 4-digit OTP"
            value={formik.values.otp}
            onChange={handleOTPChange}
            onBlur={formik.handleBlur}
          />

          {formik.touched.otp && formik.errors.otp && (
            <p className="mt-1 text-sm text-danger">{formik.errors.otp}</p>
          )}
        </div>

        <div>
          <AuthInput
            label="New Password"
            type="password"
            name="newPassword"
            placeholder="Enter your new password"
            autoComplete="new-password"
            value={formik.values.newPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />

          {formik.touched.newPassword && formik.errors.newPassword && (
            <p className="mt-1 text-sm text-danger">
              {formik.errors.newPassword}
            </p>
          )}
        </div>

        <div>
          <AuthInput
            label="Confirm New Password"
            type="password"
            name="confirmNewPassword"
            placeholder="Confirm your new password"
            autoComplete="new-password"
            value={formik.values.confirmNewPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />

          {formik.touched.confirmNewPassword &&
            formik.errors.confirmNewPassword && (
              <p className="mt-1 text-sm text-danger">
                {formik.errors.confirmNewPassword}
              </p>
            )}
        </div>

        {apiError && (
          <p className="rounded-8 bg-danger/10 p-3 text-sm text-danger">
            {apiError}
          </p>
        )}

        <AuthButton disabled={formik.isSubmitting || !email}>
          {formik.isSubmitting ? "Resetting Password..." : "Reset Password"}
        </AuthButton>
      </form>

      <p className="mt-6 text-center text-sm text-text-secondary">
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

export default ResetPassword;
