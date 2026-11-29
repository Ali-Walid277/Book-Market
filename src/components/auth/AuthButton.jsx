const AuthButton = ({ children, type = "submit", disabled = false }) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className="w-full rounded-8 bg-primary px-4 py-3 font-semibold text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
    >
      {children}
    </button>
  );
};

export default AuthButton;
