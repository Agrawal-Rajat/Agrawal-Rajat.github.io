import Navbar from "../components/layout/Navbar";
import Hero from "../components/Hero";

const Home = () => {
  return (
    <>
      <Navbar />

      <main>

        <Hero />

        <section id="projects">
          <div className="container">
            <h2>Projects</h2>
          </div>
        </section>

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
    </>
  );
};

export default Home;