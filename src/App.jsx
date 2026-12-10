import { BrowserRouter, Routes, Route } from "react-router-dom";
import React, { useEffect } from "react";
import "./index.css";
import Home from "./Pages/Home";
import About from "./Pages/About";
import AnimatedBackground from "./components/Background";
import Navbar from "./components/Navbar";
import Portofolio from "./Pages/Portofolio";
import ContactPage from "./Pages/Contact";
import ProjectDetails from "./components/ProjectDetail";
import NotFoundPage from "./Pages/404";
import { useLanguage } from "./i18n/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className="text-center">
      <hr className="my-3 border-[#e0dfdc] sm:mx-auto lg:my-6" />
      <span className="block text-sm pb-4 text-[#666666]">
        © 2026{" "}
        <a href="/#Home" className="hover:underline">
          William Kisob
        </a>
        . {t("rights")}
      </span>
    </footer>
  );
};

const LandingPage = () => {
  useEffect(() => {
    if (window.location.hash !== "#Portofolio") return;
    const timer = window.setTimeout(() => {
      const section = document.querySelector("#Portofolio");
      if (!section) return;
      const top = section.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar />
      <AnimatedBackground />
      <Home />
      <About />
      <Portofolio />
      <ContactPage />
      <Footer />
    </>
  );
};

const ProjectPageLayout = () => (
  <>
    <ProjectDetails />
    <Footer />
  </>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/project/:id" element={<ProjectPageLayout />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
