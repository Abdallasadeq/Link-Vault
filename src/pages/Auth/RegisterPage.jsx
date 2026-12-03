import {FiUser, FiMail, FiLock, FiEye, FiUserPlus, FiGithub} from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";
import { useFormik } from "formik";
function Register() {
    const formik = useFormik({
    initialValues: {
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
    },
    onSubmit: (values) => {
        console.log(values);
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
                        label="PASSWORD"
                        id="password"
                        type="password"
                        placeholder="At least 8 characters"
                        leftIcon={<FiLock />}
                        rightIcon={<FiEye />}
                        name="password"
                        value={formik.values.password}
                        onChange={formik.handleChange}
                        required
                    />
                </div>
                <div className="mb-4">
                    <AuthInput
                        label="CONFIRM PASSWORD"
                        id="confirm-password"
                        type="password"
                        placeholder="Repeat your password"
                        leftIcon={<FiLock />}
                        rightIcon={<FiEye />}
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
                <AuthButton type="submit">
                    <FiUserPlus className="w-4 h-4" />
                    Create Account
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