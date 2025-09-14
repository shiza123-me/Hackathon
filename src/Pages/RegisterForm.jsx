import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc, addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, auth, provider } from "../firebase";
import { signInWithPopup, onAuthStateChanged } from "firebase/auth";
import Toast from "../components/Toast";
import "./RegisterForm.css";

export default function RegisterForm() {
  const { id } = useParams(); // event id
  const nav = useNavigate();
  const [event, setEvent] = useState(null);
  const [loadingEvent, setLoadingEvent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState({ show: false, type: "", message: "" });
  const [user, setUser] = useState(null);
  const [registered, setRegistered] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  // Track Firebase user
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (u) {
        setUser(u);
        setForm((f) => ({ ...f, name: u.displayName || "", email: u.email || "" }));
      } else setUser(null);
    });
    return () => unsub();
  }, []);

  // Load event
  useEffect(() => {
    const loadEvent = async () => {
      setLoadingEvent(true);
      try {
        const d = await getDoc(doc(db, "events", id));
        if (d.exists()) setEvent({ id: d.id, ...d.data() });
        else setToast({ show: true, type: "error", message: "Event not found" });
      } catch (err) {
        console.error(err);
        setToast({ show: true, type: "error", message: "Failed to load event" });
      } finally {
        setLoadingEvent(false);
        setTimeout(() => setToast({ show: false }), 2500);
      }
    };
    loadEvent();
  }, [id]);

  const handleGoogleRegister = async () => {
    setSubmitting(true);
    try {
      const result = await signInWithPopup(auth, provider);
      const u = result.user;
      setUser(u);
      setForm((f) => ({ ...f, name: u.displayName || "", email: u.email || "" }));

      await addDoc(collection(db, "registrations"), {
        eventId: id,
        name: u.displayName,
        email: u.email,
        phone: form.phone || "",
        userId: u.uid,
        timestamp: serverTimestamp(),
      });

      setToast({ show: true, type: "success", message: "Registered successfully!" });
      setRegistered(true);
      setTimeout(() => nav("/success"), 1000);
    } catch (err) {
      console.error(err);
      setToast({ show: true, type: "error", message: "Google login/register failed" });
    } finally {
      setSubmitting(false);
      setTimeout(() => setToast({ show: false }), 2500);
    }
  };

  if (loadingEvent) return <div className="loading">Loading event...</div>;
  if (!event) return <div className="loading">Event not found.</div>;

  return (
    <div className="register-container">
      <Toast show={toast.show} type={toast.type} message={toast.message} />
      <div className="register-card">
        <h2>Register for: {event.title}</h2>
        <p className="event-meta">{event.date} • {event.location}</p>

        {!registered ? (
          <>
            <button className="btn-google" onClick={handleGoogleRegister} disabled={submitting}>
              {submitting ? "Registering..." : "Register / Login with Google"}
            </button>

            <form
              className="register-form"
              onSubmit={async (e) => {
                e.preventDefault();
                setSubmitting(true);
                try {
                  await addDoc(collection(db, "registrations"), {
                    eventId: id,
                    name: form.name,
                    email: form.email,
                    phone: form.phone,
                    userId: user?.uid || null,
                    timestamp: serverTimestamp(),
                  });
                  setToast({ show: true, type: "success", message: "Registered successfully!" });
                  setRegistered(true);
                  setTimeout(() => nav("/success"), 1000);
                } catch (err) {
                  console.error(err);
                  setToast({ show: true, type: "error", message: "Failed to register" });
                } finally {
                  setSubmitting(false);
                  setTimeout(() => setToast({ show: false }), 2500);
                }
              }}
            >
              <label>Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <label>Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
              <label>Phone</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
              />
              <button type="submit" className="btn-register" disabled={submitting}>
                {submitting ? "Registering..." : "Register"}
              </button>
            </form>
          </>
        ) : (
          <p className="registered-msg">You are registered for this event!</p>
        )}
      </div>
    </div>
  );
}
