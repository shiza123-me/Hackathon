import React, { useState } from "react";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "../firebase";
import Toast from "../components/Toast";
import "./AdminButton.css";

export default function AdminLogin({ onAdminLogin }) {
  const [email, setEmail] = useState("");
  const [toast, setToast] = useState({ show: false, type: "", message: "" });
  const adminEmail = "youradmin@gmail.com"; // replace with your admin email

  const handleLogin = async () => {
    if (email === adminEmail) {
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
    <div className="admin-login-container">
      <Toast show={toast.show} type={toast.type} message={toast.message} />
      <div className="admin-login-card">
        <h2>Admin Login</h2>
        <input
          type="email"
          placeholder="Enter admin email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button onClick={handleLogin} className="btn-login">
          Login
        </button>
        <button onClick={handleGoogleLogin} className="btn-google">
          Login with Google
        </button>
      </div>
    </div>
  );
}
