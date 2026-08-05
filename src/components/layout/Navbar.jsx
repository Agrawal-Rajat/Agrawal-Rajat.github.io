import { useState, useEffect } from "react";
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";

const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Projects", href: "#projects" },
    { name: "Journey", href: "#journey" },
    { name: "About", href: "#about" },
    { name: "Documents", href: "#documents" },
];

const Navbar = () => {

    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("hero");

    /* =====================================
       Navbar Background on Scroll
    ===================================== */

    useEffect(() => {

        const handleScroll = () => {

            setScrolled(window.scrollY > 40);

            const sections = document.querySelectorAll("section");

            let current = "hero";

            sections.forEach((section) => {

                const top = section.offsetTop - 120;
                const height = section.offsetHeight;

                if (
                    window.scrollY >= top &&
                    window.scrollY < top + height
                ) {
                    current = section.id;
                }

            });

            setActiveSection(current);

        };

        handleScroll();

        window.addEventListener("scroll", handleScroll);

        return () =>
            window.removeEventListener("scroll", handleScroll);

    }, []);

    /* =====================================
       Close Mobile Menu on Resize
    ===================================== */

    useEffect(() => {

        const handleResize = () => {

            if (window.innerWidth > 992) {

                setMenuOpen(false);

            }

        };

        window.addEventListener("resize", handleResize);

        return () =>
            window.removeEventListener("resize", handleResize);

    }, []);

    const closeMenu = () => {

        setMenuOpen(false);

    };

    return (

        <header
            className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}
        >

            <div className="container navbar-container">

                {/* =========================
                    LOGO
                ========================= */}

                <a
                    href="#hero"
                    className="navbar-logo"
                    onClick={closeMenu}
                >

                    Portfolio<span>.io</span>

                </a>

                {/* =========================
                    Desktop Navigation
                ========================= */}

                <nav className="navbar-desktop">

                    <ul className="navbar-links">

                        {navLinks.map((link) => (

                            <li key={link.href}>

                                <a
                                    href={link.href}
                                    className={
                                        activeSection ===
                                        link.href.substring(1)
                                            ? "active"
                                            : ""
                                    }
                                >

                                    {link.name}

                                </a>

                            </li>

                        ))}

                    </ul>

                </nav>

                {/* =========================
                    Mobile Toggle
                ========================= */}

                <button
                    className="navbar-toggle"
                    onClick={() =>
                        setMenuOpen(!menuOpen)
                    }
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >

                    {menuOpen ? (

                        <HiOutlineXMark />

                    ) : (

                        <HiOutlineBars3 />

                    )}

                </button>

            </div>

            {/* =========================
                Mobile Menu
            ========================= */}

            <nav
                className={`mobile-menu ${
                    menuOpen ? "mobile-menu-open" : ""
                }`}
            >

                <ul>

                    {navLinks.map((link) => (

                        <li key={link.href}>

                            <a
                                href={link.href}
                                onClick={closeMenu}
                                className={
                                    activeSection ===
                                    link.href.substring(1)
                                        ? "active"
                                        : ""
                                }
                            >

                                {link.name}

                            </a>

                        </li>

                    ))}

                </ul>

            </nav>

        </header>

    );

};

export default Navbar;