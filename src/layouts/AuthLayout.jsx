import { Outlet, Link } from "react-router-dom";

import ThemeToggle from "../components/theme/ThemeToggle";

const AuthLayout = () => {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>
      <div className="w-full max-w-md">
        <Link to="/" className="block text-center mb-8">
          <h1 className="text-3xl font-bold text-text-primary">Book Market</h1>

          <p className="mt-2 text-text-secondary">
            Your next favorite book starts here.
          </p>
        </Link>

        <div className="bg-surface border border-border rounded-12 p-6 shadow-lg">
          <Outlet />
        </div>

        <p className="text-center text-sm text-text-secondary mt-6">
          © {new Date().getFullYear()} Book Market. All rights reserved.
        </p>
      </div>
    </main>
  );
};

export default AuthLayout;
