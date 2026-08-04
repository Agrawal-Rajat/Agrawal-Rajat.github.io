import Navbar from "../components/layout/Navbar";
import Hero from "../components/Hero";
import Projects from "../components/Projects";

const Home = () => {
  return (
    <>
    <div className="home-page">

      <div className="hero-bg hero-bg-1"></div>
      <div className="hero-bg hero-bg-2"></div>
      <div className="hero-bg hero-bg-3"></div>
      <div className="hero-bg hero-bg-4"></div>

      <Navbar />

      <main>

        <Hero />

        <Projects />

        <section id="journey">
          <div className="container">
            <h2>Journey</h2>
          </div>
        </section>

        <section id="about">
          <div className="container">
            <h2>About</h2>
          </div>
        </section>

        <section id="documents">
          <div className="container">
            <h2>Documents</h2>
          </div>
        </section>

      </main>
    </div>
    </>
  );
};

export default Home;