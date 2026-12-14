import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserRound, Mail, ShieldCheck, LogOut, ArrowLeft } from "lucide-react";
import { getProfile } from "../services/authService";

const Profile = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await getProfile();
        setUser(response.user || response);
      } catch (err) {
        const status = err.response?.status;

        if (status === 401 || status === 403) {
          localStorage.removeItem("accessToken");
          localStorage.removeItem("user");
          navigate("/login", { replace: true });
          return;
        }

        setError(err.response?.data?.message || "Failed to load profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-border border-t-primary" />
          <p className="mt-4 text-sm text-text-secondary">
            Loading your profile...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-medium text-primary">
              ACCOUNT SETTINGS
            </p>

            <h1 className="text-3xl font-bold text-text-primary">My Profile</h1>

            <p className="mt-2 text-sm text-text-secondary">
              Manage your personal information and account.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-8 border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-danger transition hover:bg-danger hover:text-white"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        {/* Profile Card */}
        <div className="overflow-hidden rounded-16 border border-border bg-surface shadow-sm">
          <div className="h-32 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent" />

          <div className="px-6 pb-8 sm:px-8">
            {/* Avatar */}
            <div className="-mt-12 mb-5 flex items-end justify-between">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-surface bg-primary text-3xl font-bold text-white shadow-md">
                {user?.name?.charAt(0)?.toUpperCase() || "U"}
              </div>

              <div className="mb-2 flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1.5 text-xs font-semibold text-success">
                <ShieldCheck size={15} />
                Verified Account
              </div>
            </div>

            {error ? (
              <p className="rounded-8 bg-danger/10 p-4 text-sm text-danger">
                {error}
              </p>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-text-primary">
                  {user?.name || "User"}
                </h2>

                <p className="mt-1 text-sm text-text-secondary">
                  Your personal account
                </p>

                {/* Information */}
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-12 border border-border bg-background p-5">
                    <div className="mb-3 flex items-center gap-2 text-text-secondary">
                      <UserRound size={18} />
                      <span className="text-sm font-medium">Full Name</span>
                    </div>

                    <p className="font-semibold text-text-primary">
                      {user?.name || "Not available"}
                    </p>
                  </div>

                  <div className="rounded-12 border border-border bg-background p-5">
                    <div className="mb-3 flex items-center gap-2 text-text-secondary">
                      <Mail size={18} />
                      <span className="text-sm font-medium">Email Address</span>
                    </div>

                    <p className="break-all font-semibold text-text-primary">
                      {user?.email || "Not available"}
                    </p>
                  </div>
                </div>
              </>
            )}

            {/* Footer */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
              <p className="text-xs text-text-secondary">
                Your account information is securely retrieved from the server.
              </p>

              <button
                onClick={() => navigate("/")}
                className="flex items-center gap-2 text-sm font-semibold text-primary transition hover:opacity-75"
              >
                <ArrowLeft size={16} />
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Profile;
