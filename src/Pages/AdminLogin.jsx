/*import React, { useState } from "react";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "../firebase";
import Toast from "../components/Toast";
import "./AdminLogin.css";

export default function AdminLogin({ onAdminLogin }) {
  const [email, setEmail] = useState("");
  const [toast, setToast] = useState({ show: false, type: "", message: "" });

  // ⚡ Replace this with your actual admin email
  const adminEmail = "youradmin@gmail.com";

  // ===== Normal Email Login =====
  const handleLogin = () => {
    if (!email) {
      setToast({ show: true, type: "error", message: "Please enter email" });
    } else if (email.trim().toLowerCase() === adminEmail.toLowerCase()) {
      setToast({ show: true, type: "success", message: "✅ Admin login successful!" });
      onAdminLogin(true);
    } else {
      setToast({ show: true, type: "error", message: "⛔ Restricted: Not an admin" });
      onAdminLogin(false);
    }
    setTimeout(() => setToast({ show: false }), 2500);
  };

  // ===== Google Login =====
  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const userEmail = result.user.email;
      if (userEmail.toLowerCase() === adminEmail.toLowerCase()) {
        setToast({ show: true, type: "success", message: "✅ Admin login successful!" });
        onAdminLogin(true);
      } else {
        setToast({ show: true, type: "error", message: "⛔ Restricted: Not an admin" });
        onAdminLogin(false);
      }
    } catch (err) {
      console.error("Google login failed:", err);
      setToast({ show: true, type: "error", message: "⚠️ Login failed, try again" });
    }
    setTimeout(() => setToast({ show: false }), 2500);
  };

  return (
    <div className="admin-login-container">
      <Toast show={toast.show} type={toast.type} message={toast.message} />

      <div className="admin-login-card">
        <h2>🔒 Admin Login</h2>
        <p className="login-subtitle">Sign in to access the dashboard</p>

        <input
          type="email"
          placeholder="Enter admin email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={handleLogin} className="btn-login">
          Login
        </button>

        <div className="divider">OR</div>

        <button onClick={handleGoogleLogin} className="btn-google">
          <img
            src="https://www.svgrepo.com/show/355037/google.svg"
            alt="Google"
            className="google-icon"
          />
          Continue with Google
        </button>
      </div>
    </div>
  );
}*/
<div className="admin-login-container">
  <div className="admin-login-card">
    <h2>🔒 Admin Login</h2>
    <p className="login-subtitle">Sign in to access the dashboard</p>
    <input
      type="email"
      placeholder="Enter admin email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
    />
    <button onClick={handleLogin} className="btn-login">
      Login
    </button>
    <div className="divider">OR</div>
    <button onClick={handleGoogleLogin} className="btn-google">
      Continue with Google
    </button>
  </div>
</div>
