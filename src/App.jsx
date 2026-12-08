import Nav from "./sections/Nav.jsx";
import Hero from "./sections/Hero.jsx";
import Work from "./sections/Work.jsx";
import About from "./sections/About.jsx";
import Stack from "./sections/Stack.jsx";
import Contact from "./sections/Contact.jsx";

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <About />
        <Stack />
        <Contact />
      </main>
    </>
  );
}
