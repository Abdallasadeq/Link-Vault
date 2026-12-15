function AuthInput({label, id, type = "text", placeholder, leftIcon, rightIcon, value, onChange, name, required, showPassword, onTogglePassword, error, onBlur}) {
  return (
    <div>
      {label && (
        <label
          htmlFor={id}
          className="block text-vault-12 font-semibold text-vault-haze mb-2"
        >
          {label}
        </label>
      )}

      <div className="relative">
        {leftIcon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-vault-mist w-4 h-4">
            {leftIcon}
          </span>
        )}

        <input
          onBlur={onBlur}
          required={required}
          value={value}
          onChange={onChange}
          name={name}
          id={id}
          type={showPassword ? "text" : type}
          placeholder={placeholder}
          className={`w-full h-[42.2px] bg-vault-input border border-vault-graphite rounded-vault-12 ${
            leftIcon ? "pl-8" : "pl-3"
          } ${rightIcon ? "pr-9" : "pr-3"} text-vault-12 text-vault-fog placeholder:text-vault-fog outline-none`}
        />
        {rightIcon && (
          <button
          type="button"
          onClick={onTogglePassword}
          aria-label={showPassword ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-vault-mist w-4 h-4 cursor-pointer"
          >
            {rightIcon}
          </button>
        )}
      </div>
        {error && (
          <p className="text-red-400 text-[11px] mt-1">
            {error}
          </p>
        )}
    </div>
  );
}

export default AuthInput;