import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h3>
            DK<span>.</span>
          </h3>
          <p>
            Engineering Leadership | Technology Strategy | Software Innovation
          </p>
        </div>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Deepak Kumar A K. All rights reserved.</p>
          <p>Designed & Developed by Deepak Kumar A K</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
