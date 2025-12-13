import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Marouan Taleb | AI Engineer & Infrastructure Specialist</title>
        <meta
          name="description"
          content="Portfolio of Marouan Taleb - AI Engineer & Infrastructure Specialist specializing in machine learning, deep learning, NLP, and modern web development."
        />
        <meta
          name="keywords"
          content="AI Engineer, Machine Learning, Deep Learning, Python, React, TensorFlow, PyTorch, Infrastructure Specialist, Morocco"
        />
        <meta property="og:title" content="Marouan Taleb | AI Engineer & Infrastructure Specialist" />
        <meta
          property="og:description"
          content="Portfolio of Marouan Taleb - AI Engineer & Infrastructure Specialist specializing in machine learning and modern web development."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://marouantaleb.com" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Education />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;