import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

const AuthInput = ({
  label,
  type = "text",
  placeholder,
  name,
  value,
  onChange,
  onBlur,
  autoComplete,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const inputType = type === "password" && showPassword ? "text" : type;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-medium text-text-primary">
        {label}
      </label>

      <div className="relative">
        <input
          id={name}
          name={name}
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          autoComplete={autoComplete}
          className="w-full rounded-8 border border-border bg-surface px-4 py-3 pr-12 text-text-primary placeholder:text-text-secondary outline-none transition focus:border-primary"
        />

        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-primary"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
          </button>
        )}
      </div>
    </div>
  );
};

export default AuthInput;
