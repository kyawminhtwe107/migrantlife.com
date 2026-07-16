import { useEffect } from "react";
import { DeleteAccountPage } from "./pages/DeleteAccountPage";
import { DeleteUserDataPage } from "./pages/DeleteUserDataPage";
import { HomePage } from "./pages/HomePage";
import { PrivacyPage } from "./pages/PrivacyPage";

export default function App() {
  const pathname =
    typeof window !== "undefined" ? window.location.pathname.replace(/\/+$/, "") || "/" : "/";
  const isPrivacyPage = pathname === "/privacy";
  const isDeleteAccountPage = pathname === "/delete-account";
  const isDeleteUserDataPage = pathname === "/delete-user-data";

  useEffect(() => {
    document.title = isDeleteUserDataPage
      ? "Delete User Data | Migrant Life"
      : isDeleteAccountPage
      ? "Delete Account | Migrant Life"
      : isPrivacyPage
        ? "Privacy Policy | Migrant Life"
        : "Migrant Life | Life In Thailand App";
  }, [isDeleteAccountPage, isDeleteUserDataPage, isPrivacyPage]);

  if (isDeleteUserDataPage) {
    return <DeleteUserDataPage />;
  }

  if (isDeleteAccountPage) {
    return <DeleteAccountPage />;
  }

  return isPrivacyPage ? <PrivacyPage /> : <HomePage />;
}
