import {FiKey, FiMail, FiLock, FiEye, FiEyeOff} from "react-icons/fi";
import { LuShieldCheck } from "react-icons/lu";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";
import { resetPassword } from "../../services/authService.js";
import { useFormik } from "formik";
function ResetPassword() {
    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state;
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const inputRefs = useRef([]);
    const [otp, setOtp] = useState(["", "", "", ""]);
    const formik = useFormik({
        initialValues: {
            newPassword: "",
            confirmNewPassword: "",
        },
        validate: (values) => {
            const errors = {};

            const passwordRegex =
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

            if (!values.newPassword) {
                errors.newPassword = "Password is required";
            } else if (!passwordRegex.test(values.newPassword)) {
                errors.newPassword =
                    "Password must be at least 8 characters and contain uppercase, lowercase, number, and special character (@$!%*?&)";
            }

            if (!values.confirmNewPassword) {
                errors.confirmNewPassword =
                    "Please confirm your password";
            } else if (
                values.confirmNewPassword !== values.newPassword
            ) {
                errors.confirmNewPassword =
                    "Passwords do not match";
            }

            return errors;
        },

        onSubmit: async (values) => {
            setMessage("");
            try {
                const response = await resetPassword({
                    email,
                    otp: otp.join(""),
                    newPassword: values.newPassword,
                    confirmNewPassword: values.confirmNewPassword,
                });

                navigate("/login", {
                    state: { message: response.message },
                });
            } catch (error) {
                setMessage(error.message);
                setMessageType("error");
            }
        },
    });
    useEffect(() => {
        if (!email) {
            navigate("/forgot-password", { replace: true });
        }
    }, [email, navigate]);
  return (
    <section className="w-full max-w-126.25">
        <div className="text-center mb-7">
            <div className="inline-flex items-center gap-2 bg-vault-badge text-vault-badge-text border border-[#1D4ED8]/30 rounded-full px-3.5 py-1.5 text-xs font-semibold mb-4">
                <FiKey size={15} />
                <span>Security Verification</span>
            </div>
            <h1 className="text-vault-cloud text-vault-30 font-extrabold leading-tight mb-2">
                Reset Your Password
            </h1>
            <p className="text-vault-mist text-sm leading-6.5 max-w-97.5 mx-auto">
                Enter the 4-digit reset code sent to your email. The code is valid for 10 minutes.
            </p>
        </div>
        <div className="w-full bg-vault-midnight border border-vault-graphite rounded-2xl p-6 max-[426px]:px-4">
            <form onSubmit={formik.handleSubmit}>
                <div className="w-full h-[37.6px] bg-vault-email-strip border border-vault-email-border rounded-xl px-3 flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 min-w-0">
                        <FiMail className="text-vault-link shrink-0" size={16} />
                        <span className="text-vault-haze text-xs truncate">
                           {email}  
                        </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-vault-success shrink-0">
                        <LuShieldCheck size={15} />
                        <span className="text-xs font-semibold">
                            Verified Email
                        </span>
                    </div>
                </div>
                <div className="mb-5">
                    <label className="block text-vault-12 font-semibold text-vault-haze mb-2">
                        ENTER 4-DIGIT OTP
                    </label>
                    <div className="flex justify-center gap-3">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                ref={(element) => (inputRefs.current[index] = element)}
                                type="text"
                                inputMode="numeric"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => {
                                    const value = e.target.value.replace(/\D/g, "").slice(0, 1);
                                    const newOtp = [...otp];
                                    newOtp[index] = value;
                                    setOtp(newOtp);

                                    if (value && index < 3) {
                                        inputRefs.current[index + 1]?.focus();
                                    }
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === "Backspace" && !digit && index > 0) {
                                        inputRefs.current[index - 1]?.focus();
                                    }
                                }}
                                className="w-12 h-12 text-center text-vault-20 bg-vault-input border border-vault-graphite rounded-xl text-vault-cloud outline-none"
                            />
                        ))}
                    </div>
                </div>
                <div className="mb-4">
                    <AuthInput
                        onBlur={formik.handleBlur}
                        error={formik.touched.newPassword && formik.errors.newPassword}
                        label="NEW PASSWORD"
                        id="new-password"
                        type="password"
                        placeholder="At least 8 characters"
                        leftIcon={<FiLock />}
                        rightIcon={showPassword ? <FiEyeOff /> : <FiEye />}
                        showPassword={showPassword}
                        onTogglePassword={() => setShowPassword(!showPassword)}
                        name="newPassword"
                        value={formik.values.newPassword}
                        onChange={formik.handleChange}
                        required
                    />
                </div>
                <div className="mb-4">
                    <AuthInput
                        onBlur={formik.handleBlur}
                        error={formik.touched.confirmNewPassword && formik.errors.confirmNewPassword}
                        label="CONFIRM NEW PASSWORD"
                        id="confirm-new-password"
                        type="password"
                        placeholder="Repeat your new password"
                        leftIcon={<FiLock />}
                        rightIcon={showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                        showPassword={showConfirmPassword}
                        onTogglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
                        name="confirmNewPassword"
                        value={formik.values.confirmNewPassword}
                        onChange={formik.handleChange}
                        required
                    />
                </div>
                {message && (
                    <div className={`mb-4 p-3 rounded-xl text-sm text-center ${
                        messageType === "error"
                            ? "bg-red-500/10 text-red-400 border border-red-500/30"
                            : "bg-green-500/10 text-green-400 border border-green-500/30"
                    }`}>
                        {message}
                    </div>
                )}
                <AuthButton type="submit" disabled={formik.isSubmitting || otp.some((digit) => digit === "")}>
                    <FiKey size={17} />
                    {formik.isSubmitting ? "Resetting..." : "Reset Password"}
                </AuthButton>
            </form>
            <p className="text-center text-vault-mist text-xs mt-6">
                Remember your credentials?{" "}
                <Link
                    to="/login"
                    className="text-vault-cloud font-semibold cursor-pointer"
                >
                    Sign In
                </Link>
            </p>
        </div>
    </section>
  );
}

export default ResetPassword;