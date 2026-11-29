import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";

const ForgetPassword = () => {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: "",
    },

    onSubmit: (values) => {
      console.log("Forget Password Data:", values);

      navigate("/verify-otp");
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

        <AuthButton>Send OTP</AuthButton>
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
