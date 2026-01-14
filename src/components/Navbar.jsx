import "./Navbar.css";

export default function Navbar({ onLoginClick }) {
  return (
    <nav className="navbar">
      {/* Logo */}
      <h1 className="logo">SmartResume</h1>

      {/* Navigation Links */}
      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">Features</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </div>

      {/* Login Button */}
      <button className="login-btn" onClick={onLoginClick}>
        Login
      </button>
    </nav>
  );
}
