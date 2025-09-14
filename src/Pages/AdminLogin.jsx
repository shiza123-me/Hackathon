import React, { useState } from "react";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "../firebase";
import Toast from "../components/Toast";
import "./AdminLogin.css";

export default function AdminLogin({ onAdminLogin }) {
  const [email, setEmail] = useState("");
  const [toast, setToast] = useState({ show: false, type: "", message: "" });
  const adminEmail = "youradmin@gmail.com"; // Replace with your admin email

  const handleLogin = () => {
    if (email.trim() === adminEmail) {
      setToast({ show: true, type: "success", message: "Admin login successful!" });
      onAdminLogin(true);
    } else {
      setToast({ show: true, type: "error", message: "Restricted: Not an admin" });
      onAdminLogin(false);
    }
    setTimeout(() => setToast({ show: false }), 2500);
  };

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const userEmail = result.user.email;
      if (userEmail === adminEmail) {
        setToast({ show: true, type: "success", message: "Admin login successful!" });
        onAdminLogin(true);
      } else {
        setToast({ show: true, type: "error", message: "Restricted: Not an admin" });
        onAdminLogin(false);
      }
      setTimeout(() => setToast({ show: false }), 2500);
    } catch (err) {
      console.error(err);
      setToast({ show: true, type: "error", message: "Login failed" });
      setTimeout(() => setToast({ show: false }), 2500);
    }
  };

  return (
    <div className="admin-login-page">
      <Toast show={toast.show} type={toast.type} message={toast.message} />
      <div className="admin-login-card">
        <h2>🔒 Admin Login</h2>
        <p className="admin-login-desc">Enter the admin email to access the dashboard</p>
        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="btn-login" onClick={handleLogin}>
          Login
        </button>
        <span className="divider">OR</span>
        <button className="btn-google" onClick={handleGoogleLogin}>
          Login with Google
        </button>
      </div>
    </div>
  );
}
