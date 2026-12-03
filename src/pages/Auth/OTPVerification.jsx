import {FiShield, FiMail, FiArrowRight, FiArrowLeft, FiCheckCircle,} from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import AuthButton from "../../components/auth/AuthButton";
import { useFormik } from "formik";
function OTPVerification() {
    const navigate = useNavigate();
    const formik = useFormik({
    initialValues: {
        digit1: "",
        digit2: "",
        digit3: "",
        digit4: "",
        digit5: "",
        digit6: "",
    },
    onSubmit: (values) => {
        console.log(values);
        navigate("/reset-password");
    },
});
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
                We sent a 6-digit confirmation code to your email. Enter it
                below to verify your identity.
            </p>
        </header>
        <div className="bg-vault-midnight border border-vault-graphite rounded-2xl p-9  max-[426px]:p-4">
            <div className="w-full h-[41.6px] bg-vault-email-strip border border-vault-email-border rounded-vault-12 px-3 flex items-center justify-between">
                <div className="flex items-center gap-2 min-w-0">
                    <FiMail className="w-4 h-4 text-vault-link shrink-0" />
                    <span className="text-vault-12 text-vault-haze truncate">
                        alex@example.com
                    </span>
                </div>
                <button
                    onClick={() => navigate("/forgot-password")}
                    type="button"
                    className="text-vault-12 font-semibold text-vault-link cursor-pointer"
                    >
                    Change
                </button>
            </div>
            <div className="text-center mt-vault-24 mb-vault-12">
                <p className="text-vault-14 font-semibold text-vault-haze">
                    6-DIGIT SECURITY CODE
                </p>
            </div>
            <form onSubmit={formik.handleSubmit}>
            <div className="flex justify-center gap-vault-12 max-[426px]:gap-2">
                {Array.from({ length: 6 }, (_, index) => (
                    <input
                        key={index}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        required
                        aria-label={`Verification digit ${index + 1}`}
                        className="w-vault-48 h-vault-56 max-[426px]:w-9 max-[426px]:h-11 bg-vault-otp border border-vault-graphite rounded-vault-12 text-center text-vault-20 font-semibold text-vault-cloud outline-none"
                        name={`digit${index + 1}`}
                        value={formik.values[`digit${index + 1}`]}
                        onChange={formik.handleChange}
                    />
                ))}
            </div>
            <div className="w-full h-[42.2px] mt-vault-24 bg-vault-resend border border-vault-resend-border rounded-vault-12 flex items-center justify-center">
                <p className="text-vault-12 text-vault-mist">
                    Didn't get a code? Resend in{" "}
                <span className="font-bold text-vault-cloud">
                    00:36
                </span>
                </p>
            </div>
            <AuthButton type="submit" className="mt-vault-24">
                <FiCheckCircle className="w-4 h-4" />
                Verify & Continue
                <FiArrowRight className="w-4 h-4" />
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