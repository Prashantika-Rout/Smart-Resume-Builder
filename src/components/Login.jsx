import React, { useState } from "react";
import "./Login.css";

export default function Login({ onLogin, onSignInComplete }) {
  const [showSignIn, setShowSignIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  // Registration / Log In button
  const handleRegister = (e) => {
    e.preventDefault();
    // Add real registration logic here
    onLogin(); // close modal and scroll
  };

  // Sign In button for existing users
  const handleSignIn = (e) => {
    e.preventDefault();
    // Add real sign-in logic here
    onSignInComplete(); // close modal and scroll
  };

  return (
    <div className="login-modal">
      <div className="login-modal-content">
        {!showSignIn ? (
          <>
            <h2>Register / Log In</h2>
            <form onSubmit={handleRegister}>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="submit">Log In / Register</button>
            </form>
            <p style={{ marginTop: "15px" }}>
              Already registered?{" "}
              <span
                style={{ color: "#00bfff", cursor: "pointer", fontWeight: "bold" }}
                onClick={() => setShowSignIn(true)}
              >
                Sign In
              </span>
            </p>
          </>
        ) : (
          <>
            <h2>Sign In</h2>
            <form onSubmit={handleSignIn}>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <div className="signin-options">
                <label>
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />{" "}
                  Remember Me
                </label>
                <span className="forgot-password">Forgot Password?</span>
              </div>

              <button type="submit">Sign In</button>
              <p
                style={{ marginTop: "15px", cursor: "pointer", color: "#00bfff" }}
                onClick={() => setShowSignIn(false)}
              >
                Back to Register
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
