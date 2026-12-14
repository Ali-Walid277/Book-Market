import { useState } from "react";
import { useFormik } from "formik";
import { Link, useLocation, useNavigate } from "react-router-dom";

import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";

import { verifyOTP, resendOTP } from "../../services/authService";
import { otpSchema } from "../../utils/validationSchemas";

const VerifyOTP = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // استقبال الإيميل من صفحة Register
  const email = location.state?.email;

  const [apiError, setApiError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [resendLoading, setResendLoading] = useState(false);
  const [remainingAttempts, setRemainingAttempts] = useState(null);
  const [resendBlocked, setResendBlocked] = useState(false);

  // تأكيد كود OTP
  const formik = useFormik({
    initialValues: {
      otp: "",
    },

    validationSchema: otpSchema,

    onSubmit: async (values, { setSubmitting }) => {
      setApiError("");
      setSuccessMessage("");

      try {
        const response = await verifyOTP({
          email,
          otp: values.otp,
        });

        navigate("/login", {
          state: { message: response.message },
        });
      } catch (error) {
        setApiError(
          error.response?.data?.message || "Invalid OTP. Please try again.",
        );
      } finally {
        setSubmitting(false);
      }
    },
  });

  // إعادة إرسال كود OTP
  const handleResendOTP = async () => {
    setApiError("");
    setSuccessMessage("");
    setResendLoading(true);

    try {
      const response = await resendOTP(email);

      setSuccessMessage(response.message);

      if (response.remainingAttempts !== undefined) {
        setRemainingAttempts(response.remainingAttempts);
      }
    } catch (error) {
      const status = error.response?.status;
      const message = error.response?.data?.message;

      setApiError(message || "Could not resend the code. Please try again.");

      if (status === 429) {
        setResendBlocked(true);
      }
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-text-primary">
          Verify Your Email
        </h2>

        <p className="mt-2 text-sm text-text-secondary">
          Enter the verification code sent to your email address.
        </p>

        {email && (
          <p className="mt-2 text-sm font-medium text-primary">{email}</p>
        )}
      </div>

      {!email && (
        <p className="mb-4 rounded-8 bg-danger/10 p-3 text-sm text-danger">
          Email address is missing. Please register again.
        </p>
      )}

      <form onSubmit={formik.handleSubmit} className="flex flex-col gap-5">
        <div>
          <AuthInput
            label="Verification Code"
            name="otp"
            placeholder="Enter your 4-digit OTP"
            value={formik.values.otp}
            onChange={(event) =>
              formik.setFieldValue(
                "otp",
                event.target.value.replace(/\D/g, "").slice(0, 4),
              )
            }
            onBlur={formik.handleBlur}
          />

          {formik.touched.otp && formik.errors.otp && (
            <p className="mt-1 text-sm text-danger">{formik.errors.otp}</p>
          )}
        </div>

        {apiError && (
          <p className="rounded-8 bg-danger/10 p-3 text-sm text-danger">
            {apiError}
          </p>
        )}

        {successMessage && (
          <p className="rounded-8 bg-success/10 p-3 text-sm text-success">
            {successMessage}
          </p>
        )}

        <AuthButton disabled={formik.isSubmitting || !email}>
          {formik.isSubmitting ? "Verifying..." : "Verify Code"}
        </AuthButton>
      </form>

      <div className="mt-6 text-center text-sm text-text-secondary">
        <span>Didn't receive the code? </span>

        <button
          type="button"
          onClick={handleResendOTP}
          disabled={resendLoading || resendBlocked || !email}
          className="font-semibold text-primary hover:text-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          {resendLoading
            ? "Sending..."
            : resendBlocked
              ? "Resend Disabled"
              : "Resend Code"}
        </button>

        {remainingAttempts !== null && (
          <p className="mt-2">Remaining resend attempts: {remainingAttempts}</p>
        )}
      </div>

      <p className="mt-4 text-center text-sm">
        <Link to="/register" className="text-text-secondary hover:text-primary">
          Back to Register
        </Link>
      </p>
    </div>
  );
};

export default VerifyOTP;
