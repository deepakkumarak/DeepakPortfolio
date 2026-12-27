import { useState, useEffect } from 'react';
import './Navbar.css';

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    const closeMenu = () => {
        setMenuOpen(false);
    };

    useEffect(() => {

        const sections = document.querySelectorAll(
            '#home, #about, #skills, #experience, #projects, #contact'
        );

        const observer = new IntersectionObserver(
            (entries) => {

                const visibleSections = entries
                    .filter(entry => entry.isIntersecting)
                    .sort(
                        (a, b) =>
                            b.intersectionRatio - a.intersectionRatio
                    );

                if (visibleSections.length > 0) {
                    setActiveSection(visibleSections[0].target.id);
                }
            },
            {
                rootMargin: '-100px 0px -55% 0px',
                threshold: 0
            }
        );

        sections.forEach(section => observer.observe(section));

        return () => {
            observer.disconnect();
        };

    }, []);

    return (
        <nav className="navbar">

            <div className="navbar-logo">
                DK<span>.</span>
            </div>

            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
            >
                {menuOpen ? '✕' : '☰'}
            </button>

            <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>

                <li>
                    <a
                        href="#home"
                        className={activeSection === 'home' ? 'active' : ''}
                        onClick={closeMenu}
                    >
                        Home
                    </a>
                </li>

                <li>
                    <a
                        href="#about"
                        className={activeSection === 'about' ? 'active' : ''}
                        onClick={closeMenu}
                    >
                        About
                    </a>
                </li>

                <li>
                    <a
                        href="#skills"
                        className={activeSection === 'skills' ? 'active' : ''}
                        onClick={closeMenu}
                    >
                        Skills
                    </a>
                </li>

                <li>
                    <a
                        href="#experience"
                        className={activeSection === 'experience' ? 'active' : ''}
                        onClick={closeMenu}
                    >
                        Experience
                    </a>
                </li>

                <li>
                    <a
                        href="#projects"
                        className={activeSection === 'projects' ? 'active' : ''}
                        onClick={closeMenu}
                    >
                        Projects
                    </a>
                </li>

                <li>
                    <a
                        href="#contact"
                        className={activeSection === 'contact' ? 'active' : ''}
                        onClick={closeMenu}
                    >
                        Contact
                    </a>
                </li>

            </ul>

        </nav>
    );
}

export default Navbar;