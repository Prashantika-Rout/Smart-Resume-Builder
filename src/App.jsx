import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ResumeIntro from "./components/ResumeIntro";
import Footer from "./components/Footer";
import EditTemplate from "./components/EditTemplate";
import Login from "./components/Login";

export default function App() {
  const [showLogin, setShowLogin] = useState(false);

  const scrollToStartBuilding = () => {
    const element = document.querySelector(".resume-intro");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLogin = () => {
    setShowLogin(false);
    scrollToStartBuilding();
  };

  const handleSignInComplete = () => {
    setShowLogin(false);
    scrollToStartBuilding();
  };

  return (
    <Router>
      <Navbar onLoginClick={() => setShowLogin(true)} />


      <main style={{ flex: 1 }}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero onGetStarted={() => setShowLogin(true)} />
                <ResumeIntro />

                {showLogin && (
                  <Login
                    onLogin={handleLogin}
                    onSignInComplete={handleSignInComplete}
                  />
                )}
              </>
            }
          />
          <Route path="/edit" element={<EditTemplate />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}
