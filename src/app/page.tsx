import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Credentials from "@/components/Credentials";
import Contact from "@/components/Contact";

/** Gap between sections — the latent field stays visible in the seams. */
function FieldGap() {
  return <div aria-hidden className="h-[14vh] md:h-[20vh]" />;
}

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Projects />
        <FieldGap />
        <About />
        <FieldGap />
        <Skills />
        <FieldGap />
        <Credentials />
        <FieldGap />
        <Contact />
      </main>
    </>
  );
}
