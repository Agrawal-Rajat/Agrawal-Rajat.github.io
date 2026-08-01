import { useState } from "react";

const Navbar = () => {

    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (

        <header className="navbar">

            <div className="container navbar-container">

                {/* ===============================
                    LOGO
                ================================ */}

                <a
                    href="#hero"
                    className="navbar-logo"
                    onClick={closeMenu}
                >
                    Portfolio<span>.io</span>
                </a>


                {/* ===============================
                    NAVIGATION
                ================================ */}

                <nav
                    className={`navbar-links ${
                        menuOpen ? "active" : ""
                    }`}
                >

                    <a
                        href="#hero"
                        className="navbar-link"
                        onClick={closeMenu}
                    >
                        Home
                    </a>

                    <a
                        href="#projects"
                        className="navbar-link"
                        onClick={closeMenu}
                    >
                        Projects
                    </a>

                    <a
                        href="#journey"
                        className="navbar-link"
                        onClick={closeMenu}
                    >
                        Journey
                    </a>

                    <a
                        href="#about"
                        className="navbar-link"
                        onClick={closeMenu}
                    >
                        About
                    </a>

                    <a
                        href="#documents"
                        className="navbar-link"
                        onClick={closeMenu}
                    >
                        Documents
                    </a>

                </nav>


                {/* ===============================
                    MOBILE MENU BUTTON
                ================================ */}

                <button
                    className={`menu-toggle ${
                        menuOpen ? "active" : ""
                    }`}
                    onClick={() =>
                        setMenuOpen(!menuOpen)
                    }
                    aria-label="Toggle Navigation"
                    aria-expanded={menuOpen}
                >

                    <span></span>
                    <span></span>
                    <span></span>

                </button>

            </div>

        </header>

    );

};

export default Navbar;