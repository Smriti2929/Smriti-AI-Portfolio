import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Publications from "@/components/sections/Publications";
import GitHubRepos from "@/components/sections/GitHubRepos";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative overflow-x-hidden">
      <Navbar />
      <main className="flex-grow flex flex-col">
        <Hero />
        <div className="container mx-auto px-6 md:px-12 lg:px-24 py-24 space-y-32">
          <About />
          <Skills />
          <Projects />
          <Publications />
          <GitHubRepos />
          <Experience />
          <Education />
          <Certifications />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}
