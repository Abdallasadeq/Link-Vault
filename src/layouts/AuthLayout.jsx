import { Outlet } from "react-router-dom";
function AuthLayout() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-vault-background px-4 py-8 font-vault">
      <Outlet />
    </main>
  );
}

export default AuthLayout;