import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";
import "./Nav.css"; // Import your CSS

export default function Navbar() {
  const [user, setUser] = useState(null);
  const nav = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u ? { name: u.displayName, email: u.email, uid: u.uid, photo: u.photoURL } : null);
    });
    return () => unsub();
  }, []);

  const logout = async () => {
    await signOut(auth);
    nav("/");
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo">Event Registration</Link>

        <nav className="nav-links">
          <Link to="/events" className="nav-item">Events</Link>
          <Link to="/admin" className="nav-item">Admin</Link>

          {user ? (
            <div className="user-info">
              {user.photo && <img src={user.photo} alt="avatar" className="avatar" />}
              <span className="username">{user.name?.split(" ")[0]}</span>
              <button onClick={logout} className="btn-logout">Logout</button>
            </div>
          ) : (
            <Link to="/" className="btn-login">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
