import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ResumeOnboarding.css";

export default function ResumeOnboarding({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [selections, setSelections] = useState({
    resumeType: "",
    photo: "",
    industry: ""
  });

  const handleSelection = (step, value) => {
    setSelections(prev => ({
      ...prev,
      [step]: value
    }));
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    // Store selections in localStorage or pass via URL params
    localStorage.setItem("resumeOnboarding", JSON.stringify(selections));
    onClose();
    navigate("/edit");
  };

  if (!isOpen) return null;

  return (
    <div className="onboarding-modal-overlay">
      <div className="onboarding-modal">
        <div className="modal-header">
          <h2>Let's Build Your Resume</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          {/* Step 1: Resume Type */}
          {currentStep === 1 && (
            <div className="step">
              <div className="step-indicator">
                <span className="step-number active">1</span>
                <span className="step-number">2</span>
                <span className="step-number">3</span>
              </div>
              <h3>Step 1: Resume Type</h3>
              <div className="options">
                <button
                  className={`option-btn ${selections.resumeType === 'fresher' ? 'selected' : ''}`}
                  onClick={() => handleSelection('resumeType', 'fresher')}
                >
                  <div className="option-icon">👨‍🎓</div>
                  <div className="option-text">
                    <h4>Fresher</h4>
                    <p>Just starting your career</p>
                  </div>
                </button>
                <button
                  className={`option-btn ${selections.resumeType === 'experienced' ? 'selected' : ''}`}
                  onClick={() => handleSelection('resumeType', 'experienced')}
                >
                  <div className="option-icon">👔</div>
                  <div className="option-text">
                    <h4>Experienced</h4>
                    <p>Have work experience</p>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Photo */}
          {currentStep === 2 && (
            <div className="step">
              <div className="step-indicator">
                <span className="step-number completed">✓</span>
                <span className="step-number active">2</span>
                <span className="step-number">3</span>
              </div>
              <h3>Step 2: Photo</h3>
              <div className="options">
                <button
                  className={`option-btn ${selections.photo === 'with' ? 'selected' : ''}`}
                  onClick={() => handleSelection('photo', 'with')}
                >
                  <div className="option-icon">📸</div>
                  <div className="option-text">
                    <h4>With Photo</h4>
                    <p>Include your professional photo</p>
                  </div>
                </button>
                <button
                  className={`option-btn ${selections.photo === 'without' ? 'selected' : ''}`}
                  onClick={() => handleSelection('photo', 'without')}
                >
                  <div className="option-icon">🚫</div>
                  <div className="option-text">
                    <h4>Without Photo</h4>
                    <p>No photo needed</p>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Industry */}
          {currentStep === 3 && (
            <div className="step">
              <div className="step-indicator">
                <span className="step-number completed">✓</span>
                <span className="step-number completed">✓</span>
                <span className="step-number active">3</span>
              </div>
              <h3>Step 3: Industry</h3>
              <div className="options">
                <button
                  className={`option-btn ${selections.industry === 'it' ? 'selected' : ''}`}
                  onClick={() => handleSelection('industry', 'it')}
                >
                  <div className="option-icon">💻</div>
                  <div className="option-text">
                    <h4>IT / Software</h4>
                    <p>Tech and software roles</p>
                  </div>
                </button>
                <button
                  className={`option-btn ${selections.industry === 'non-it' ? 'selected' : ''}`}
                  onClick={() => handleSelection('industry', 'non-it')}
                >
                  <div className="option-icon">🏭</div>
                  <div className="option-text">
                    <h4>Non-IT / Core</h4>
                    <p>Engineering, manufacturing, etc.</p>
                  </div>
                </button>
                <button
                  className={`option-btn ${selections.industry === 'management' ? 'selected' : ''}`}
                  onClick={() => handleSelection('industry', 'management')}
                >
                  <div className="option-icon">📊</div>
                  <div className="option-text">
                    <h4>Management / MBA</h4>
                    <p>Business and management roles</p>
                  </div>
                </button>
                <button
                  className={`option-btn ${selections.industry === 'design' ? 'selected' : ''}`}
                  onClick={() => handleSelection('industry', 'design')}
                >
                  <div className="option-icon">🎨</div>
                  <div className="option-text">
                    <h4>Design / Creative</h4>
                    <p>Creative and design fields</p>
                  </div>
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          {currentStep > 1 && (
            <button className="nav-btn prev" onClick={prevStep}>
              Previous
            </button>
          )}
          {currentStep < 3 ? (
            <button
              className="nav-btn next"
              onClick={nextStep}
              disabled={
                (currentStep === 1 && !selections.resumeType) ||
                (currentStep === 2 && !selections.photo)
              }
            >
              Next
            </button>
          ) : (
            <button
              className="nav-btn submit"
              onClick={handleSubmit}
              disabled={!selections.industry}
            >
              Start Building Resume
            </button>
          )}
        </div>
      </div>
    </div>
  );
}