import {FiShield, FiMail, FiLock, FiEye, FiLogIn, FiGithub, FiEyeOff} from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";
import { useFormik } from "formik";
import { login } from "../../services/authService.js";
import { useState } from "react";
function Login() {
    const navigate = useNavigate();
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const formik = useFormik({
    initialValues: {
        email: "",
        password: "",
        rememberMe: false
    },
    validate: (values) => {
        const errors = {};

        if (!values.email.trim()) {
            errors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
            errors.email = "Invalid email address";
        }

        if (!values.password) {
            errors.password = "Password is required";
        }

        return errors;
    },
    onSubmit: async (values) => {
        setMessage("");
        setMessageType("");
        try {
            const { rememberMe, ...userData } = values;
            await login(userData, rememberMe);
            navigate("/", { replace: true });
        } catch (error) {
            setMessage(error.message);
            setMessageType("error");
        }
    },
});
  return (
    <section className="w-full max-w-110">
        <header className="text-center mb-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-vault-graphite bg-vault-badge px-3 py-1 mb-4">
                <FiShield className="w-3 h-3 text-vault-badge-text" />
                <span className="text-vault-12 font-semibold text-vault-badge-text">
                    Secure Sign In
                </span>
            </div>
            <h1 className="text-vault-30 font-extrabold text-vault-cloud mb-2">
                Welcome back
            </h1>
            <p className="text-vault-14 font-normal text-vault-mist leading-relaxed">
                Sign in to your LinkVault account to access your saved links
                and collections.
            </p>
        </header>
        <div className="bg-vault-midnight border border-vault-graphite rounded-2xl p-7 max-[426px]:px-4">
            <form onSubmit={formik.handleSubmit}noValidate>
                {message && (
                    <div className={`mb-4 p-3 rounded-xl text-sm ${
                        messageType === "error"
                        ? "bg-red-500/10 text-red-400 border border-red-500/20"
                        : "bg-green-500/10 text-green-400 border border-green-500/20"
                    }`}>
                        {message}
                    </div>
                )}
                <div className="mb-4">
                    <AuthInput
                        onBlur={formik.handleBlur}
                        error={formik.touched.email && formik.errors.email}
                        label="EMAIL ADDRESS"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        required
                        name="email"
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        leftIcon={<FiMail />}
                    />
                </div>
                <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                        <label htmlFor="password" className="text-vault-12 font-semibold text-vault-haze">
                        PASSWORD
                        </label>
                        <Link
                            to="/forgot-password"
                            className="text-vault-12 text-[#38BDF8] cursor-pointer"
                        >
                            Forgot password?
                        </Link>
                    </div>
                        <AuthInput
                            onBlur={formik.handleBlur}
                            error={formik.touched.password && formik.errors.password}
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            leftIcon={<FiLock />}
                            rightIcon={
                                showPassword
                                ? <FiEyeOff />
                                : <FiEye />
                            }
                            showPassword={showPassword}
                            onTogglePassword={() => setShowPassword(!showPassword)}
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            name="password"
                            required
                        />
                    </div>
                <div className="flex items-center gap-2 mb-4">
                    <input
                        type="checkbox"
                        name="rememberMe"
                        checked={formik.values.rememberMe}
                        onChange={formik.handleChange}
                        className="w-3.25 h-3.25 accent-vault-midnight cursor-pointer shrink-0"
                    />

                    <label className="text-vault-12 text-vault-mist cursor-pointer">
                        Remember me on this device
                    </label>
                </div>
                <AuthButton type="submit" disabled={formik.isSubmitting}>
                    <FiLogIn className="w-4 h-4" />
                    Sign In
                </AuthButton>
            </form>
            <div className="flex items-center gap-3 my-5">
                <div className="h-px bg-vault-abyss flex-1"></div>
                <span className="text-vault-12 text-vault-fog whitespace-nowrap">
                OR CONTINUE WITH
                </span>
                <div className="h-px bg-vault-abyss flex-1"></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
                <a
                    href="https://www.google.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 rounded-vault-12 bg-vault-abyss text-vault-haze text-vault-12 font-semibold flex items-center justify-center gap-2 cursor-pointer"
                >
                    <FcGoogle className="w-4 h-4" />
                    Google
                </a>
                <a
                    href="https://github.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 rounded-vault-12 bg-vault-abyss text-vault-haze text-vault-12 font-semibold flex items-center justify-center gap-2 cursor-pointer"
                    >
                    <FiGithub className="w-4 h-4" />
                    GitHub
                </a>
            </div>
            <p className="text-center text-vault-12 text-vault-mist mt-7">
                Don't have an account?{" "}
                <Link to="/register" className="text-vault-cloud font-semibold cursor-pointer">
                    Create one now →
                </Link>
            </p>
        </div>
    </section>
  );
}

export default Login;