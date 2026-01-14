import React, { useRef, useEffect, useState } from "react";
import { Camera, Clock, Briefcase } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ResumeOnboarding from "./ResumeOnboarding";
import "./ResumeIntro.css";

export default function ResumeIntro() {
  const featuresRef = useRef(null);
  const [showFeatures, setShowFeatures] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setShowFeatures(true);
      },
      { threshold: 0.3 }
    );
    if (featuresRef.current) observer.observe(featuresRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="resume-intro">
        <div className="intro-header">
          <h1>
            Create a resume
            <br />
            <span className="highlight">that gets results</span>
          </h1>
          <div className="intro-actions">
            <button
              className="choose-template-btn"
              onClick={() => setShowOnboarding(true)}
            >
              Start Building Resume
            </button>
          </div>
        </div>
        <div className="intro-features" ref={featuresRef}>
          <div
            className={`feature-card fade-in delay-0 ${
              showFeatures ? "visible" : ""
            }`}
          >
            <Camera className="feature-icon green" />
            <h3>Recruiter-Approved Resume</h3>
            <p>
              We work with recruiters to design resume templates that format
              automatically.
            </p>
          </div>
          <div
            className={`feature-card fade-in delay-1 ${
              showFeatures ? "visible" : ""
            }`}
          >
            <Clock className="feature-icon blue" />
            <h3>Finish Your Resume in 15 Minutes</h3>
            <p>
              Resume Now helps you tackle your work experience by reminding you
              what you did at your job.
            </p>
          </div>
          <div
            className={`feature-card fade-in delay-2 ${
              showFeatures ? "visible" : ""
            }`}
          >
            <Briefcase className="feature-icon orange" />
            <h3>Land an Interview</h3>
            <p>
              We suggest the skills you should add. It helped over a million
              people get interviews.
            </p>
          </div>
        </div>
      </section>
      <ResumeOnboarding
        isOpen={showOnboarding}
        onClose={() => setShowOnboarding(false)}
      />
    </>
  );
}