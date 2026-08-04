import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const featuredProjects = [
    {
        id: 1,
        title: "Jarvis AI Assistant",
        filename: "jarvis.py",
        description:
            "Offline-first AI assistant capable of voice interaction, desktop automation and intelligent system control.",
        technologies: ["Python", "VOSK", "SQLite", "pyttsx3"],
        image: "https://placehold.co/1280x720?text=Jarvis+Screenshot",
        demo: "#",
        slug: "jarvis-ai",
    },

    {
        id: 2,
        title: "Portfolio Website",
        filename: "portfolio.jsx",
        description:
            "Modern portfolio website focused on premium UI, performance and responsive design.",
        technologies: ["React", "Vite", "CSS"],
        image: "https://placehold.co/1280x720?text=Portfolio+Screenshot",
        demo: "#",
        slug: "portfolio",
    },

    {
        id: 3,
        title: "File Organizer CLI",
        filename: "organizer.py",
        description:
            "Command line application that automatically organizes files using intelligent rules.",
        technologies: ["Python", "CLI", "Automation"],
        image: "https://placehold.co/1280x720?text=CLI+Screenshot",
        demo: "#",
        slug: "file-organizer",
    },

    {
        id: 4,
        title: "Maa Global Care",
        filename: "app.jsx",
        description:
            "Corporate pharmaceutical website featuring a modern product showcase and responsive interface.",
        technologies: ["React", "Vite", "CSS"],
        image: "https://placehold.co/1280x720?text=Maa+Global+Care",
        demo: "#",
        slug: "maa-global-care",
    },
];

const Projects = () => {

    const [currentProject, setCurrentProject] = useState(0);

    const [direction, setDirection] = useState(1);

    


    const project = featuredProjects[currentProject];

    const changeProject = (step) => {
    
        setDirection(step);

        setCurrentProject((prev) => {

            let next = prev + step;

            if(next < 0){

                next = featuredProjects.length - 1;

            }

            if(next >= featuredProjects.length){

                next = 0;

            }

            return next;

        });

    };

    return (

        <section
            id="projects"
            className="projects"
        >

            <div className="container">

                {/* ======================================
                    HEADER
                ====================================== */}

                <div className="projects-header">

                    <div className="projects-heading">

                        <span className="section-label">
                            Featured Work
                        </span>

                        <h2>
                            Featured Projects
                        </h2>

                        <p>
                            Crafting modern software, intelligent
                            applications and beautiful digital
                            experiences.
                        </p>

                    </div>

                    <div className="projects-counter">

                        <span className="current-project">

                            {String(currentProject + 1).padStart(2, "0")}

                        </span>

                        <div className="projects-progress">

                            <div
                                className="projects-progress-fill"
                                style={{
                                    width: `${((currentProject + 1) / featuredProjects.length) * 100}%`
                                }}
                            />

                        </div>

                        <span className="total-projects">

                            {String(featuredProjects.length).padStart(2, "0")}

                        </span>

                    </div>

                </div>

                {/* ======================================
                    SHOWCASE
                ====================================== */}

                <div className="project-showcase-wrapper">

                    <AnimatePresence
                        mode="wait"
                        initial={false}
                    >

                    <motion.div

                        key={project.id}

                        className="project-showcase"

                        initial={{
                            x: direction > 0 ? 160 : -160,
                            opacity: 0
                        }}

                        animate={{
                            x: 0,
                            opacity: 1
                        }}

                        exit={{
                            x: direction > 0 ? -160 : 160,
                            opacity: 0
                        }}

                        transition={{
                            duration: 0.65,
                            ease: [0.25, 1, 0.5, 1]
                        }}

                        style={{
                            position: "absolute",
                            inset: 0
                        }}

                    >

                    <div className="project-window">

                        {/* Window Bar */}

                        <div className="project-window-bar">

                            <div className="window-dots">

                                <span className="dot red"></span>

                                <span className="dot yellow"></span>

                                <span className="dot green"></span>

                            </div>

                            <span className="window-file">

                                {project.filename}

                            </span>

                        </div>

                        {/* Preview */}

                        <div className="project-preview">

                            <img
                                src={project.image}
                                alt={project.title}
                            />

                            {/* Overlay Content */}

                            <div className="project-overlay">

                                <h3>

                                    {project.title}

                                </h3>

                                <div className="project-tech">

                                    {project.technologies.map((tech) => (

                                        <span key={tech}>

                                            {tech}

                                        </span>

                                    ))}

                                </div>

                                <p>

                                    {project.description}

                                </p>

                                <div className="project-links">

                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-primary"
                                    >
                                        Live Demo
                                    </a>

                                    <a
                                        href={`/projects/${project.slug}`}
                                        className="btn btn-secondary"
                                    >
                                        View Case Study →
                                    </a>

                                </div>

                            </div>

                        </div>

                    </div>

                    </motion.div>

                    </AnimatePresence>

                </div>

                <div
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        gap: "1rem",
                        marginTop: "2rem"
                    }}
                >

                    <button
                        className="btn btn-secondary"
                        onClick={() => changeProject(-1)}
                    >
                        Previous
                    </button>

                    <button
                        className="btn btn-primary"
                        onClick={() => changeProject(1)}
                    >
                        Next
                    </button>

                </div>

            </div>

        </section>

    );

};

export default Projects;