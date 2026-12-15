import {FiShield, FiMail, FiArrowRight, FiArrowLeft, FiCheckCircle,} from "react-icons/fi";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthButton from "../../components/auth/AuthButton";
import { useFormik } from "formik";
import { useEffect, useRef, useState } from "react";
import { verifyOtp, resendOtp } from "../../services/authService.js"
function OTPVerification() {
    const location = useLocation();
    const navigate = useNavigate();
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const [remainingAttempts, setRemainingAttempts] = useState(5);
    const [timer, setTimer] = useState(60);
    const inputRefs = useRef([]);
    useEffect (() => {
        if(location.state == null){
            navigate("/register")
        } 
    },[location.state, navigate]) 
    
    useEffect(() => {
        if (timer <= 0) return;

        const interval = setInterval(() => {
            setTimer((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [timer]);

    const formik = useFormik({
        initialValues: {
            digit1: "",
            digit2: "",
            digit3: "",
            digit4: "",
        },
    onSubmit: async (values) => {
        const otp = [values.digit1, values.digit2, values.digit3, values.digit4].join("");
        const userData = {
            email: location.state,
            otp: otp
        }
        setIsLoading(true);
        setMessage("");
        setMessageType("");
        try{
            const mes = await verifyOtp(userData);
            navigate("/login", {
                state: { message: mes.message }
            });
        }catch (error){
            setMessage(error.message)
            setMessageType("error"); 
        }finally {
            setIsLoading(false);
        }
    },
});

const handleResend = async () => {
    setIsResending(true);
    setMessage("");
    setMessageType("");

    try {
        const response = await resendOtp({
            email: location.state
        });

        setMessage(response.message);
        setMessageType("success");
        setRemainingAttempts(response.remainingAttempts);
        setTimer(60);

        formik.resetForm();

    } catch (error) {
        setMessage(error.message);
        setMessageType("error");
        if (error.message.includes("Too many OTP resend attempts")) {
            setRemainingAttempts(0);
        }

    } finally {
        setIsResending(false);
    }
};

  return (
    <section className="w-full max-w-126.25">
        <header className="text-center mb-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-vault-graphite bg-vault-badge px-3 py-1 mb-4">
                <FiShield className="w-3 h-3 text-vault-badge-text" />
                <span className="text-vault-12 font-semibold text-vault-badge-text">
                Identity Verification
                </span>
            </div>
            <h1 className="text-vault-30 font-extrabold text-vault-cloud mb-2">
                Enter verification code
            </h1>
            <p className="text-vault-14 font-normal text-vault-mist leading-relaxed">
                We sent a 4-digit confirmation code to your email. Enter it
                below to verify your identity.
            </p>
        </header>
        <div className="bg-vault-midnight border border-vault-graphite rounded-2xl p-9  max-[426px]:p-4">
            <div className="w-full h-[41.6px] bg-vault-email-strip border border-vault-email-border rounded-vault-12 px-3 flex items-center justify-between">
                <div className="flex items-center gap-2 min-w-0">
                    <FiMail className="w-4 h-4 text-vault-link shrink-0" />
                    <span className="text-vault-12 text-vault-haze truncate">
                        {location.state}
                    </span>
                </div>
                <button
                    onClick={() => navigate("/register")}
                    type="button"
                    className="text-vault-12 font-semibold text-vault-link cursor-pointer"
                    >
                    Change
                </button>
            </div>
            <div className="text-center mt-vault-24 mb-vault-12">
                <p className="text-vault-14 font-semibold text-vault-haze">
                    4-DIGIT SECURITY CODE
                </p>
            </div>
            <form onSubmit={formik.handleSubmit}>
            <div className="flex justify-center gap-vault-12 max-[426px]:gap-2">
                {Array.from({ length: 4 }, (_, index) => (
                    <input
                        key={index}
                        ref={(element) => (inputRefs.current[index] = element)}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        required
                        aria-label={`Verification digit ${index + 1}`}
                        className="w-vault-48 h-vault-56 max-[426px]:w-9 max-[426px]:h-11 bg-vault-otp border border-vault-graphite rounded-vault-12 text-center text-vault-20 font-semibold text-vault-cloud outline-none"
                        name={`digit${index + 1}`}
                        value={formik.values[`digit${index + 1}`]}
                        onChange={(event) => {
                            const value = event.target.value.replace(/\D/g, "").slice(0, 1);
                            formik.setFieldValue(`digit${index + 1}`, value);
                            if (value && index < 3) {
                                inputRefs.current[index + 1]?.focus();
                            }
                        }}
                        onKeyDown={(event) => {
                            if (event.key === "Backspace" && !formik.values[`digit${index + 1}`] && index > 0) {
                                inputRefs.current[index - 1]?.focus();
                            }
                        }}
                    />
                ))}
            </div>
            <div className="w-full h-[42.2px] mt-vault-24 bg-vault-resend border border-vault-resend-border rounded-vault-12 flex items-center justify-center">
                {timer > 0 ? (
                    <p className="text-vault-12 text-vault-mist">
                        Didn't get a code? Resend in{" "}
                        <span className="font-bold text-vault-cloud">
                            {String(Math.floor(timer / 60)).padStart(2, "0")}:
                            {String(timer % 60).padStart(2, "0")}
                        </span>
                    </p>
                ) : (
                    <button
                        type="button"
                        onClick={handleResend}
                        disabled={isResending || remainingAttempts <= 0}
                        className="text-vault-12 font-semibold text-vault-link cursor-pointer disabled:opacity-50"
                    >
                        {isResending
                            ? "Sending..."
                            : "Resend verification code"}
                    </button>
                )}
            </div>
                <p className="text-center text-vault-12 text-vault-mist mt-3">
                    {remainingAttempts > 0
                        ? `${remainingAttempts} resend attempts remaining`
                        : "You have reached the resend limit. Please try again in 60 minutes."}
                </p>
            {message && (
                <div
                    className={`mt-4 px-4 py-3 rounded-xl border text-center ${
                        messageType === "success"
                            ? "border-green-500/30 bg-green-500/10 text-green-400"
                            : "border-red-500/30 bg-red-500/10 text-red-400"
                    }`}
                >
                    <p className="text-sm font-medium">{message}</p>
                </div>
            )}
            <AuthButton
                type="submit"
                disabled={isLoading || isResending}
                className="mt-vault-24"
            >
                <FiCheckCircle className="w-4 h-4" />
                {isLoading ? "Verifying..." : "Verify & Continue"}
                {!isLoading && <FiArrowRight className="w-4 h-4" />}
            </AuthButton>
            </form>
            <div className="flex justify-center mt-vault-35.41">
                <Link
                    to="/forgot-password"
                    className="flex items-center gap-2 text-vault-12 text-vault-mist cursor-pointer"
                >
                    <FiArrowLeft className="w-3 h-3" />
                    Back to Request Code
                </Link>
            </div>
        </div>
    </section>
  );
}

export default OTPVerification;