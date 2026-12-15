import AuthInput from "../../components/auth/AuthInput";
import {FiKey, FiMail, FiSend, FiArrowRight, FiArrowLeft} from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import AuthButton from "../../components/auth/AuthButton";
import { forgotPassword } from "../../services/authService.js";
import { useFormik } from "formik";
import { useState } from "react";
function ForgotPassword() {    
    const [message, setMessage] = useState("");
    const navigate = useNavigate();
    const formik = useFormik({
        initialValues : {
            email: ""
        },
        onSubmit: async (values) => {
            setMessage("");
            try {
                await forgotPassword(values);
                navigate("/reset-password", {
                    state: values.email,
                });

            } catch (error) {
                setMessage(error.message);
            }
        },
    });
  return (
    <section className="w-full max-w-113">
        <header className="text-center mb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-vault-graphite bg-vault-badge px-3 py-1 mb-4">
                <FiKey className="w-3 h-3 text-vault-badge-text" />
                <span className="text-vault-12 font-semibold text-vault-badge-text">
                    Password Recovery
                </span>
            </div>
            <h1 className="text-vault-30 font-extrabold text-vault-cloud mb-2">
                Reset your password
            </h1>
            <p className="text-vault-14 font-normal text-vault-mist leading-relaxed">
                Forgot your password? Enter your email address and we will
                send you a 4-digit verification code to reset it.
            </p>
        </header>
        <div className="bg-vault-midnight border border-vault-graphite rounded-2xl p-8 max-[426px]:px-4">
            <form onSubmit={formik.handleSubmit}>
                <div className="mb-4">
                    <AuthInput
                        label="REGISTERED EMAIL"
                        id="email"
                        type="email"
                        placeholder="you@domain.com"
                        leftIcon={<FiMail />}
                        required
                        name="email"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                    />
                </div>
                {message && (
                    <div className="mb-4 px-4 py-3 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 text-center">
                        <p className="text-sm font-medium">
                            {message}
                        </p>
                    </div>
                )}
                <AuthButton
                    type="submit"
                    disabled={formik.isSubmitting}
                >
                    <FiSend className="w-4 h-4" />
                    {formik.isSubmitting
                        ? "Sending..."
                        : "Send Verification Code"}
                    {!formik.isSubmitting && (
                        <FiArrowRight className="w-4 h-4" />
                    )}
                </AuthButton>
            </form>
            <div className="flex items-center justify-center mt-8">
                <Link
                    to="/login"
                    className="flex items-center gap-2 text-vault-12 text-vault-mist cursor-pointer"
                    >
                    <FiArrowLeft className="w-3 h-3" />
                    Back to Sign In
                </Link>
            </div>
        </div>
    </section>
  );
}

export default ForgotPassword;