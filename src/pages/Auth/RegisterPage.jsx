import {FiUser, FiMail, FiLock, FiEye, FiUserPlus, FiGithub, FiEyeOff} from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";
import { useFormik } from "formik";
import { signup } from "../../services/authService.js"
import { useState } from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
function Register() {
    const navigate = useNavigate();
    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false)
    const [messageType, setMessageType] = useState("");
    const [showPassword, setShowPassword] = useState(false);    
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const formik = useFormik({
    initialValues: {
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
    },
    validate: (values) => {
        const errors = {};

        if (!values.fullName.trim()) {
            errors.fullName = "Full name is required";
        }

        if (!values.email.trim()) {
            errors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
            errors.email = "Invalid email address";
        }

        if (!values.password) {
            errors.password = "Password is required";
        } else if (values.password.length < 8) {
            errors.password = "At least 8 characters";
        } else if (!/[A-Z]/.test(values.password)) {
            errors.password = "At least one uppercase letter";
        } else if (!/[a-z]/.test(values.password)) {
            errors.password = "At least one lowercase letter";
        } else if (!/[0-9]/.test(values.password)) {
            errors.password = "At least one number";
        } else if (!/[@$!%*?&]/.test(values.password)) {
            errors.password = "At least one special character (@$!%*?&)";
        }

        if (!values.confirmPassword) {
            errors.confirmPassword = "Confirm your password";
        } else if (values.confirmPassword !== values.password) {
            errors.confirmPassword = "Passwords do not match";
        }

        return errors;
    },
    onSubmit: async (values) => {
        const {fullName, ...rest} = values
        const x = {...rest, name:fullName}
        setIsLoading(true);
        setMessage("");
        setMessageType("");
        try {
            setMessage ((await signup(x)).message);
            setMessageType("success");
            navigate("/otp-verification", {state: values.email})
        }catch (error) {
            setMessage (error.message);
            setMessageType("error")
        }finally {
            setIsLoading(false)
        }  
    },
});
  return (
    <section className="w-full max-w-110">
        <header className="text-center mb-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-vault-graphite bg-vault-badge px-3 py-1 mb-4">
                <span className="text-vault-badge-text text-vault-12">✧</span>
                <span className="text-vault-12 font-semibold text-vault-badge-text">
                Free Vault Account
                </span>
            </div>
            <h1 className="text-vault-30 font-extrabold text-vault-cloud mb-2">
                Create your account
            </h1>
            <p className="text-vault-14 font-normal text-vault-mist leading-relaxed">
                Join LinkVault to store, tag, and organize all your essential
                bookmarks in one secure vault.
            </p>
        </header>
        <div className="bg-vault-midnight border border-vault-graphite rounded-2xl p-7 max-[426px]:px-4">
            <form onSubmit={formik.handleSubmit}>
                <div className="mb-4">
                    <AuthInput
                        onBlur={formik.handleBlur}
                        error={formik.touched.fullName && formik.errors.fullName}
                        label="FULL NAME"
                        id="full-name"
                        type="text"
                        placeholder="Sarah Connor"
                        leftIcon={<FiUser />}
                        name="fullName"
                        value={formik.values.fullName}
                        onChange={formik.handleChange}
                        required
                    />  
                </div>
                <div className="mb-4">
                    <AuthInput
                        onBlur={formik.handleBlur}
                        error={formik.touched.email && formik.errors.email}
                        label="EMAIL ADDRESS"
                        id="email"
                        type="email"
                        placeholder="you@domain.com"
                        leftIcon={<FiMail />}
                        name="email"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        required
                    />
                </div>
                <div className="mb-4">
                    <AuthInput
                        onBlur={formik.handleBlur}
                        error={formik.touched.password && formik.errors.password}
                        label="PASSWORD"
                        id="password"
                        type="password"
                        placeholder="At least 8 characters"
                        leftIcon={<FiLock />}
                        rightIcon={showPassword ? <FiEyeOff /> : <FiEye />}
                        showPassword={showPassword}
                        onTogglePassword={() => setShowPassword(!showPassword)}
                        name="password"
                        value={formik.values.password}
                        onChange={formik.handleChange}
                        required
                    />
                </div>
                <div className="mb-4">
                    <AuthInput
                        onBlur={formik.handleBlur}
                        error={formik.touched.confirmPassword && formik.errors.confirmPassword}
                        label="CONFIRM PASSWORD"
                        id="confirm-password"
                        type="password"
                        placeholder="Repeat your password"
                        leftIcon={<FiLock />}
                        rightIcon={showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                        showPassword={showConfirmPassword}
                        onTogglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
                        name="confirmPassword"
                        value={formik.values.confirmPassword}
                        onChange={formik.handleChange}
                        required
                    />
                </div>
                <div className="flex items-center gap-2 mb-4">
                    <input
                        id="terms"
                        required
                        type="checkbox"
                        className="w-3.25 h-3.25 accent-vault-midnight shrink-0"
                    />
                    <p className="text-vault-12 text-vault-mist">
                        I agree to LinkVault's{" "}
                        <a href="#" className="underline">Terms of Service</a>
                        {" "}and{" "}
                        <a href="#" className="underline">Privacy Policy</a>.
                    </p>
                </div>
                {message !== "" && (
                    <p className={`text-vault-12 text-center font-medium rounded-vault-8 px-3 py-2.5 mt-3 mb-4 leading-relaxed border ${
                                messageType === "success"
                                    ? "text-green-400 bg-green-400/10 border-green-400/20"
                                    : "text-red-400 bg-red-400/10 border-red-400/20"
                            }`}>
                        {message}
                    </p>
                )}
                <AuthButton type="submit" disabled={isLoading}>
                    {isLoading ? <AiOutlineLoading3Quarters className="w-4 h-4 animate-spin" /> : <FiUserPlus className="w-4 h-4" />}
                    {isLoading == false ? "Create Account" : "Creating Account"}
                </AuthButton>
            </form>
            <div className="flex items-center gap-3 my-5">
                <div className="h-px bg-vault-abyss flex-1"></div>
                <span className="cursor-pointer text-vault-12 text-vault-fog">
                    OR SIGN UP WITH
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
                    Already have an account?{" "}
                <Link to="/login" className="text-vault-cloud font-semibold">
                    Sign In →
                </Link>
            </p>
        </div>
    </section>
  );
}

export default Register;