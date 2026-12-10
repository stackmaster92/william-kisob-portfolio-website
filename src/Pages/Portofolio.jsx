import React, { useEffect, useState, useCallback } from "react";
import { projects as staticProjects } from "../data/projects";
import { certificates as staticCertificates } from "../data/certificates";
import { useLanguage } from "../i18n/LanguageContext";

import CardProject from "../components/CardProject";
import TechStackIcon from "../components/TechStackIcon";
import AOS from "aos";
import "aos/dist/aos.css";
import Certificate from "../components/Certificate";
import { LayoutGrid, Award, Boxes } from "lucide-react";


const ToggleButton = ({ onClick, isShowingMore }) => {
  const { t } = useLanguage();
  return (
  <button
    onClick={onClick}
    className="
      px-3 py-1.5
      text-[#666666] 
      hover:text-[#0a66c2] 
      text-sm 
      font-medium 
      transition-all 
      duration-300 
      ease-in-out
      flex 
      items-center 
      gap-2
      bg-white 
      hover:bg-[#e7f3ff]
      rounded-md
      border 
      border-[#e0dfdc]
      hover:border-[#0a66c2]
      backdrop-blur-sm
      group
      relative
      overflow-hidden
    "
  >
    <span className="relative z-10 flex items-center gap-2">
      {isShowingMore ? t("seeLess") : t("seeMore")}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`
          transition-transform 
          duration-300 
          ${isShowingMore ? "group-hover:-translate-y-0.5" : "group-hover:translate-y-0.5"}
        `}
      >
        <polyline points={isShowingMore ? "18 15 12 9 6 15" : "6 9 12 15 18 9"}></polyline>
      </svg>
    </span>
    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#0a66c2] transition-all duration-300 group-hover:w-full"></span>
  </button>
  );
};


function TabPanel({ children, value, index, id }) {
  if (value !== index) return null;
  return (
    <div role="tabpanel" id={id} className="pt-6">
      {children}
    </div>
  );
}

// Tech Stack - AI/ML, Data Engineering, DevOps, and Full-Stack
const techStacks = [
  { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", language: "Python" },
  { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg", language: "FastAPI" },
  { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", language: "TypeScript" },
  { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg", language: "JavaScript" },
  { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg", language: "Java" },
  { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg", language: "React" },
  { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg", language: "Next.js" },
  { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg", language: "Node.js" },
  { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", language: "PostgreSQL" },
  { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", language: "Docker" },
  { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg", language: "Kubernetes" },
  { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg", language: "AWS" },
];

export default function FullWidthTabs() {
  const { t } = useLanguage();
  const [value, setValue] = useState(0);
  const projects = staticProjects;
  const certificates = staticCertificates;
  const tabs = [
    { id: "projects-panel", label: t("projectsTab"), icon: LayoutGrid, count: projects.length },
    { id: "certificates-panel", label: t("certificatesTab"), icon: Award, count: certificates.length },
    { id: "tech-panel", label: t("techTab"), icon: Boxes, count: techStacks.length },
  ];
  const [showAllProjects, setShowAllProjects] = useState(false);
  const isMobile = window.innerWidth < 768;
  const initialItems = isMobile ? 4 : 6;

  useEffect(() => {
    AOS.init({
      once: false,
    });
  }, []);


  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const toggleShowMore = useCallback(() => {
    setShowAllProjects(prev => !prev);
  }, []);

  const displayedProjects = showAllProjects ? projects : projects.slice(0, initialItems);

  // Sisa dari komponen (return statement) tidak ada perubahan
  return (
    <div className="md:px-[10%] px-[5%] w-full sm:mt-0 mt-[3rem] bg-[#f3f2ef] overflow-hidden" id="Portofolio">
      {/* Header section - unchanged */}
      <div className="text-left pb-6" data-aos="fade-up" data-aos-duration="1000">
        <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2 w-full">
          <span className="text-[#0a66c2]">02.</span>
          <span className="text-[#0a66c2]">{t("portfolio")}</span>
          <span className="h-[1px] flex-1 bg-gradient-to-r from-[#0a66c2]/60 to-transparent ml-2"></span>
        </h2>
      </div>

      <div>
        <div className="relative z-10 rounded-xl border border-[#e0dfdc] bg-white p-1.5 shadow-sm">
          <div role="tablist" aria-label={t("portfolio")} className="grid grid-cols-3 gap-1.5">
            {tabs.map((tab, index) => {
              const Icon = tab.icon;
              const selected = value === index;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`${tab.id}-tab`}
                  aria-selected={selected}
                  aria-controls={tab.id}
                  onClick={() => handleChange(null, index)}
                  className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-lg px-2 py-2.5 text-xs font-semibold transition-colors sm:flex-row sm:gap-2 sm:px-3 sm:py-3 sm:text-sm ${
                    selected
                      ? "bg-[#0a66c2] text-white shadow-sm"
                      : "text-[#191919] hover:bg-[#f3f2ef]"
                  }`}
                >
                  <Icon className="hidden h-4 w-4 shrink-0 sm:block" />
                  <span className="leading-tight">{tab.label}</span>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${
                    selected ? "bg-white/20 text-white" : "bg-[#f3f2ef] text-[#666666]"
                  }`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <TabPanel value={value} index={0} id="projects-panel">
            <div className="container mx-auto flex justify-center items-center overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-5 auto-rows-fr">
                {displayedProjects.map((project, index) => (
                  <div
                    key={project.id || index}
                    className="h-full"
                    data-aos={index % 3 === 0 ? "fade-up-right" : index % 3 === 1 ? "fade-up" : "fade-up-left"}
                    data-aos-duration={index % 3 === 0 ? "1000" : index % 3 === 1 ? "1200" : "1000"}
                  >
                    <CardProject
                      Img={project.Img}
                      Title={project.Title}
                      Description={project.Description}
                      Company={project.Company}
                      Period={project.Period}
                      Link={project.Link}
                      id={project.id}
                      ImageFit={project.ImageFit}
                    />
                  </div>
                ))}
              </div>
            </div>
            {projects.length > initialItems && (
              <div className="mt-6 w-full flex justify-start">
                <ToggleButton
                  onClick={toggleShowMore}
                  isShowingMore={showAllProjects}
                />
              </div>
            )}
          </TabPanel>

          <TabPanel value={value} index={1} id="certificates-panel">
            <div className="container mx-auto flex justify-center items-center overflow-hidden">
              {certificates.length === 0 && (
                <p className="text-[#666666] text-sm md:text-base py-8">{t("noCertificates")}</p>
              )}
              <div className="grid w-full grid-cols-1 md:grid-cols-3 md:gap-5 gap-4 items-stretch">
                {certificates.map((certificate, index) => (
                  <div
                    key={certificate.id || index}
                    data-aos={index % 3 === 0 ? "fade-up-right" : index % 3 === 1 ? "fade-up" : "fade-up-left"}
                    data-aos-duration={index % 3 === 0 ? "1000" : index % 3 === 1 ? "1200" : "1000"}
                  >
                    <Certificate ImgSertif={certificate.Img} title={certificate.title} />
                  </div>
                ))}
              </div>
            </div>
          </TabPanel>

          <TabPanel value={value} index={2} id="tech-panel">
            <div className="container mx-auto flex justify-center items-center overflow-hidden pb-[5%]">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 lg:gap-8 gap-5">
                {techStacks.map((stack, index) => (
                  <div
                    key={index}
                    data-aos={index % 3 === 0 ? "fade-up-right" : index % 3 === 1 ? "fade-up" : "fade-up-left"}
                    data-aos-duration={index % 3 === 0 ? "1000" : index % 3 === 1 ? "1200" : "1000"}
                  >
                    <TechStackIcon TechStackIcon={stack.icon} Language={stack.language} />
                  </div>
                ))}
              </div>
            </div>
          </TabPanel>
        </div>
      </div>
    </div>
  );
}