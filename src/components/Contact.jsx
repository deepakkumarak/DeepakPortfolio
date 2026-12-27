import useScrollAnimation from "../hooks/useScrollAnimation";
import "./Contact.css";

function ContactItem({ icon, title, children, index }) {
  const itemRef = useScrollAnimation();

  return (
    <div
      className="contact-item scroll-animate"
      ref={itemRef}
      style={{ transitionDelay: `${index * 0.2}s` }}
    >
      <span>{icon}</span>
      <div>
        <h4>{title}</h4>
        {children}
      </div>
    </div>
  );
}

function Contact() {
  const headingRef = useScrollAnimation();
  const buttonRef = useScrollAnimation();

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        {/* Section Heading */}
        <div className="section-heading scroll-animate" ref={headingRef}>
          <p>GET IN TOUCH</p>
          <h2>Let's Connect</h2>
        </div>

        {/* Introduction */}
        <div className="contact-content">
          <h3>Have an opportunity or an interesting project in mind?</h3>

          <p>
            I'm always interested in connecting with technology leaders,
            recruiters and professionals to explore opportunities in engineering
            leadership, technology transformation and software development.
          </p>

          {/* Contact Cards */}
          <div className="contact-details">
            <ContactItem icon="✉️" title="Email" index={0}>
              <a href="mailto:deepak.ak2000@gmail.com">
                deepak.ak2000@gmail.com
              </a>
            </ContactItem>

            <ContactItem icon="💼" title="LinkedIn" index={1}>
              <a
                href="https://www.linkedin.com/in/Deepak-Kumar-AK"
                target="_blank"
                rel="noreferrer"
              >
                Connect on LinkedIn
              </a>
            </ContactItem>

            <ContactItem icon="💻" title="GitHub" index={2}>
              <a
                href="https://github.com/deepakkumarak"
                target="_blank"
                rel="noreferrer"
              >
                Explore My Projects
              </a>
            </ContactItem>
          </div>

          {/* Get In Touch Button */}
          <a
            href="mailto:deepak.ak2000@gmail.com"
            className="contact-button scroll-animate"
            ref={buttonRef}
          >
            Get In Touch →
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
