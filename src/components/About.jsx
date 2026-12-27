import useScrollAnimation from '../hooks/useScrollAnimation';
import './About.css';

function About() {

    const headingRef = useScrollAnimation();
    const textRef = useScrollAnimation();
    const card1Ref = useScrollAnimation();
    const card2Ref = useScrollAnimation();
    const card3Ref = useScrollAnimation();
    const card4Ref = useScrollAnimation();

    return (
        <section className="about" id="about">

            <div className="about-container">

                <div className="section-heading scroll-animate" ref={headingRef}>
                    <p>GET TO KNOW ME</p>
                    <h2>About Me</h2>
                </div>

                <div className="about-content">

                    <div className="about-text scroll-animate" ref={textRef}>

                        <h3>
                            Engineering Leader with a Passion
                            for Technology and Innovation
                        </h3>

                        <p>
                            I am a technology professional with 16+ years
                            of experience in software engineering,
                            engineering leadership and enterprise
                            application development.
                        </p>

                        <p>
                            During my tenure at Oracle Cerner, I led
                            engineering teams within the Accessibility
                            Center of Excellence, driving accessibility
                            initiatives across enterprise healthcare
                            applications and collaborating with
                            cross-functional teams.
                        </p>

                        <p>
                            My experience spans engineering management,
                            platform modernisation, technical delivery,
                            team development and hands-on software
                            engineering. I enjoy solving complex
                            engineering challenges and translating
                            business requirements into scalable
                            technology solutions.
                        </p>

                    </div>

                    <div className="about-highlights">

                        <div className="highlight-card scroll-animate" ref={card1Ref}>
                            <h3>16+</h3>
                            <p>Years of Experience</p>
                        </div>

                        <div className="highlight-card scroll-animate" ref={card2Ref}>
                            <h3>8+</h3>
                            <p>Years in Engineering Leadership</p>
                        </div>

                        <div className="highlight-card scroll-animate" ref={card3Ref}>
                            <h3>100+</h3>
                            <p>Enterprise Applications</p>
                        </div>

                        <div className="highlight-card scroll-animate" ref={card4Ref}>
                            <h3>60+</h3>
                            <p>Cross-functional Engineers</p>
                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default About;