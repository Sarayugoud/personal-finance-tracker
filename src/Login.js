import React, { useState, useEffect } from "react";

const Login = ({ onLoginSuccess }) => {
  const [passwordInput, setPasswordInput] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  useEffect(() => {
    const storedPassword = localStorage.getItem("financeAppPassword");
    setIsSignup(!storedPassword);
  }, []);

  const handleSignup = (e) => {
    e.preventDefault();
    if (passwordInput.length < 4) {
      setError("Password must be at least 4 characters.");
      return;
    }
    if (passwordInput !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    localStorage.setItem("financeAppPassword", passwordInput);
    onLoginSuccess();
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const storedPassword = localStorage.getItem("financeAppPassword");
    if (passwordInput === storedPassword) {
      onLoginSuccess();
    } else {
      setError("Incorrect password.");
    }
  };

  return (
    <div style={bgStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>{isSignup ? "Create Password" : "Login"}</h2>
        <form onSubmit={isSignup ? handleSignup : handleLogin} style={{ width: "100%" }}>
          <input
            type="password"
            placeholder="Password"
            value={passwordInput}
            onChange={e => { setPasswordInput(e.target.value); setError(""); }}
            required
            style={inputStyle}
          />
          {isSignup && (
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={e => { setConfirmPassword(e.target.value); setError(""); }}
              required
              style={inputStyle}
            />
          )}
          <button type="submit" style={buttonStyle}>
            {isSignup ? "Sign Up" : "Login"}
          </button>
        </form>
        {error && <p style={errorStyle}>{error}</p>}
      </div>
    </div>
  );
};

// Fullscreen background image + overlay
const bgStyle = {
  minHeight: "100vh",
  width: "100vw",
  background: `
    linear-gradient(rgba(20,20,20,.55), rgba(20,20,20,.55)),
    url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80') no-repeat center center/cover
  `,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const titleStyle = {
  margin: "0 0 1.5rem",
  fontWeight: "bold",
  fontSize: "1.8rem",
  textAlign: "center"
};

const cardStyle = {
  width: "100%",
  maxWidth: "250px",   // Reduced from 400px
  padding: "0.5rem",   // Reduced from 2rem
  background: "rgba(255,255,255,0.95)",
  color: "#233",
  borderRadius: "14px",
  boxShadow: "0 8px 32px rgba(0,0,0,0.35)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

const inputStyle = {
  width: "100%",
  padding: "0.4rem 0.5rem",  // smaller height
  fontSize: "0.85rem",       // smaller font
  marginBottom: "0.65rem",
  borderRadius: "6px",
  border: "1px solid #ccc",
  outline: "none",
  background: "#fafafa",
};
const buttonStyle = {
  width: "100%",
  padding: "0.5rem",        // smaller height
  background: "linear-gradient(90deg,#1976d2,#2196f3)",
  color: "#fff",
  fontWeight: "bold",
  fontSize: "0.9rem",       // smaller font size
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const errorStyle = {
  color: "salmon",
  marginTop: "1rem",
  textAlign: "center",
};

export default Login;

