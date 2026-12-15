function AuthButton({ children, type = "button", className = "" , onClick, disabled = false,}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`w-full h-11 bg-vault-cloud text-vault-midnight rounded-vault-12 text-vault-14 font-semibold flex items-center justify-center gap-2 cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}

export default AuthButton;