import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";

const VerifyOTP = () => {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      otp: "",
    },

    onSubmit: (values) => {
      console.log("OTP Data:", values);

      navigate("/reset-password");
    },
  });

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-text-primary">
          Verify Your Email
        </h2>

        <p className="mt-2 text-sm text-text-secondary">
          Enter the verification code sent to your email address.
        </p>
      </div>

      <form onSubmit={formik.handleSubmit} className="flex flex-col gap-5">
        <AuthInput
          label="Verification Code"
          name="otp"
          placeholder="Enter your OTP code"
          value={formik.values.otp}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        <AuthButton>Verify Code</AuthButton>
      </form>

      <p className="mt-6 text-center text-sm text-text-secondary">
        Didn't receive the code?{" "}
        <button
          type="button"
          className="font-semibold text-primary hover:text-primary-hover"
        >
          Resend Code
        </button>
      </p>

      <p className="mt-4 text-center text-sm">
        <Link
          to="/forget-password"
          className="text-text-secondary hover:text-primary"
        >
          Back
        </Link>
      </p>
    </div>
  );
};

export default VerifyOTP;
