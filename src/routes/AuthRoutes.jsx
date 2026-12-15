import { Routes, Route } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Auth/Login";
import RegisterPage from "../pages/Auth/RegisterPage";
import ForgotPassword from "../pages/Auth/ForgotPassword";
import ResetPassword from "../pages/Auth/ResetPassword";
import OTPVerification from "../pages/Auth/OTPVerification";
import AppRoutes from "./AppRoutes";
export default function AuthRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AppRoutes />} />
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/otp-verification" element={<OTPVerification />} />
      </Route>
    </Routes>
  );
}
