import {FiKey, FiMail, FiLock ,FiEye} from "react-icons/fi";
import { LuShieldCheck } from "react-icons/lu";
import { Link, useNavigate } from "react-router-dom";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";
import { useFormik } from "formik";
function ResetPassword() {
    const navigate = useNavigate();
    const formik = useFormik({
    initialValues: {
        newPassword: "",
        confirmNewPassword: "",
    },
    onSubmit: (values) => {
        console.log(values);
        navigate("/login");
    },
});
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
                Enter your 6-digit OTP code and choose a new secure
                password for your vault.
            </p>
        </div>
        <div className="w-full bg-vault-midnight border border-vault-graphite rounded-2xl p-6 max-[426px]:px-4">
            <form onSubmit={formik.handleSubmit}>
                <div className="w-full h-[37.6px] bg-vault-email-strip border border-vault-email-border rounded-xl px-3 flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 min-w-0">
                        <FiMail className="text-vault-link shrink-0" size={16} />
                        <span className="text-vault-haze text-xs truncate">
                            alex@example.com
                        </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-vault-success shrink-0">
                        <LuShieldCheck size={15} />
                        <span className="text-xs font-semibold">
                            Verified Email
                        </span>
                    </div>
                </div>
                <div className="mb-4">
                    <AuthInput
                        label="NEW PASSWORD"
                        id="new-password"
                        type="password"
                        placeholder="At least 8 characters"
                        leftIcon={<FiLock />}
                        rightIcon={<FiEye />}
                        name="newPassword"
                        value={formik.values.newPassword}
                        onChange={formik.handleChange}
                        required
                    />
                </div>
                <div className="mb-4">
                    <AuthInput
                        label="CONFIRM NEW PASSWORD"
                        id="confirm-new-password"
                        type="password"
                        placeholder="Repeat your new password"
                        leftIcon={<FiLock />}
                        rightIcon={<FiEye />}
                        name="confirmNewPassword"
                        value={formik.values.confirmNewPassword}
                        onChange={formik.handleChange}
                        required
                    />
                </div>
                <AuthButton type="submit">
                    <FiKey size={17} />
                    Reset Password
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