import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";

const ResetPassword = () => {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      password: "",
      confirmPassword: "",
    },

    onSubmit: (values) => {
      console.log("Reset Password Data:", values);

      navigate("/login");
    },
  });

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-text-primary">Reset Password</h2>

        <p className="mt-2 text-sm text-text-secondary">
          Create a new password for your account.
        </p>
      </div>

      <form onSubmit={formik.handleSubmit} className="flex flex-col gap-5">
        <AuthInput
          label="New Password"
          type="password"
          name="password"
          placeholder="Enter your new password"
          autoComplete="new-password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        <AuthInput
          label="Confirm New Password"
          type="password"
          name="confirmPassword"
          placeholder="Confirm your new password"
          autoComplete="new-password"
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        <AuthButton>Reset Password</AuthButton>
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
