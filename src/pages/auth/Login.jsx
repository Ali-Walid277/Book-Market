import { useFormik } from "formik";
import { Link } from "react-router-dom";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";

const Login = () => {
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    onSubmit: (values) => {
      console.log("Login Data:", values);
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

        <div className="flex justify-end">
          <Link
            to="/forget-password"
            className="text-sm font-medium text-primary hover:text-primary-hover"
          >
            Forgot Password?
          </Link>
        </div>

        <AuthButton>Sign In</AuthButton>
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
