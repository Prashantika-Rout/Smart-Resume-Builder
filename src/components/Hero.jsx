import "./Hero.css";

export default function Hero({ onGetStarted }) {
  return (
    <section className="hero" id="home">
      {/* Left Text Section */}
      <div className="hero-text">
        <h1>Build Your Resume in Minutes</h1>
        <p>
          Create professional, job-winning resumes with our smart, easy-to-use
          resume builder.
        </p>
        <button
          className="get-started-btn"
          onClick={onGetStarted} // opens login modal instead of scrolling
        >
          Get Started
        </button>
      </div>

      {/* Right Image Section */}
      <div className="hero-image">
        <img
          src="https://images.pexels.com/photos/5989925/pexels-photo-5989925.jpeg"
          alt="Resume Illustration"
        />
      </div>
    </section>
  );
}
