import { auth } from "./firebase-config.js";

import {
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const logoutBtn =
document.getElementById("logoutBtn");

if (logoutBtn) {

  logoutBtn.addEventListener(
    "click",
    async () => {

      const confirmLogout =
        confirm(
          "Are you sure you want to logout?"
        );

      if (!confirmLogout) return;

      try {

        await signOut(auth);

        alert(
          "Logged out successfully"
        );

        window.location.href =
          "index.html";

      } catch (error) {

        console.error(error);

        alert(
          "Logout failed"
        );
      }
    }
  );
}