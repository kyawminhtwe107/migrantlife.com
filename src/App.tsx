import { useEffect } from "react";
import { DeleteAccountPage } from "./pages/DeleteAccountPage";
import { DeleteUserDataPage } from "./pages/DeleteUserDataPage";
import { HomePage } from "./pages/HomePage";
import { LoginPage } from "./pages/LoginPage";
import { PrivacyPage } from "./pages/PrivacyPage";

export default function App() {
  const pathname =
    typeof window !== "undefined" ? window.location.pathname.replace(/\/+$/, "") || "/" : "/";
  const isPrivacyPage = pathname === "/privacy";
  const isDeleteAccountPage = pathname === "/delete-account";
  const isDeleteUserDataPage = pathname === "/delete-user-data";
  const isLoginPage = pathname === "/login";

  useEffect(() => {
    document.title = isDeleteUserDataPage
      ? "Delete User Data | Migrant Life"
      : isDeleteAccountPage
      ? "Delete Account | Migrant Life"
      : isLoginPage
        ? "Login | Migrant Life"
      : isPrivacyPage
        ? "Privacy Policy | Migrant Life"
        : "Migrant Life | Life In Thailand App";
  }, [isDeleteAccountPage, isDeleteUserDataPage, isLoginPage, isPrivacyPage]);

  if (isDeleteUserDataPage) {
    return <DeleteUserDataPage />;
  }

  if (isDeleteAccountPage) {
    return <DeleteAccountPage />;
  }

  if (isLoginPage) {
    return <LoginPage />;
  }

  return isPrivacyPage ? <PrivacyPage /> : <HomePage />;
}
