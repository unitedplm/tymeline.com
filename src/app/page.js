"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [mode, setMode] = useState("personal");
  const [email, setEmail] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  // remember login
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) setLoggedIn(true);
  }, []);

  function login() {
    localStorage.setItem("user", JSON.stringify({ email, mode }));
    setLoggedIn(true);
  }

  function logout() {
    localStorage.removeItem("user");
    setLoggedIn(false);
  }

  // DASHBOARD
  if (loggedIn) {
    const user = JSON.parse(localStorage.getItem("user"));

    return (
      <div style={styles.page}>
        <div style={styles.card}>
          <h1>Dashboard</h1>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Mode:</b> {user.mode}</p>

          <button style={styles.button} onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    );
  }

  // LOGIN SCREEN
  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Tymeline</h1>

        <div style={styles.toggle}>
          <button
            onClick={() => setMode("personal")}
            style={mode === "personal" ? styles.active : styles.inactive}
          >
            Personal
          </button>

          <button
            onClick={() => setMode("business")}
            style={mode === "business" ? styles.active : styles.inactive}
          >
            Business
          </button>
        </div>

        <input
          placeholder="Email"
          style={styles.input}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="Password"
          type="password"
          style={styles.input}
        />

        <button style={styles.button} onClick={login}>
          Login
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #1e3c72, #2a5298)",
    fontFamily: "Arial",
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "12px",
    width: "90%",
    maxWidth: "400px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
  },
  toggle: {
    display: "flex",
    marginBottom: "15px",
  },
  active: {
    flex: 1,
    padding: "10px",
    border: "none",
    background: "#2a5298",
    color: "white",
    cursor: "pointer",
  },
  inactive: {
    flex: 1,
    padding: "10px",
    border: "none",
    background: "#ddd",
    cursor: "pointer",
  },
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "10px",
    fontSize: "16px",
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "#2a5298",
    color: "white",
    border: "none",
    fontSize: "16px",
    cursor: "pointer",
  },
};
