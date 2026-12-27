import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-greeting hero-entrance greeting-animation">
          HELLO, I'M
        </p>

        <h1 className="hero-entrance name-animation">
          Deepak Kumar <span>A K</span>
        </h1>

        <h2 className="hero-entrance headline-animation">
          Engineering Leader | Technology Strategist
        </h2>

        <p className="hero-description hero-entrance description-animation">
          With 16+ years of experience in software engineering, I specialise in
          building enterprise applications, leading high-performing engineering
          teams, modernising technology platforms and driving technology
          transformation.
        </p>

        <div className="hero-buttons hero-entrance buttons-animation">
          <a href="#projects" className="btn-primary">
            View My Work
          </a>

          <a href="#contact" className="btn-secondary">
            Let's Connect
          </a>

          <a
            href="/Deepak_Kumar_Resume.pdf"
            download="Deepak_Kumar_Resume.pdf"
            className="btn-resume"
          >
            Download Resume ↓
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
