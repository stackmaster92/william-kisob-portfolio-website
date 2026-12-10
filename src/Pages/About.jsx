import React, { useEffect, memo, useMemo, useState, useRef } from "react"
import { FileText, Code, Globe, ArrowUpRight, ChevronDown, Briefcase, Building2, Calendar, CheckCircle2, TrendingUp, Zap, MapPin, ChevronLeft, ChevronRight, Server, Cloud, Target, Layers, Monitor, Brain } from "lucide-react"
import AOS from 'aos'
import 'aos/dist/aos.css'
import druidLearning from "../images/companies/Druid Learning.png"
import gravitate from "../images/companies/Gravitate.png"
import outlier from "../images/companies/Outlier.png"
import chattermill from "../images/companies/Chattermill.png"
import epam from "../images/companies/EPAM.jpg"
import prosa from "../images/companies/Prosa.svg"
import databricks from "../images/companies/Databricks.svg"
import amazon from "../images/companies/Amazon.svg"
import globant from "../images/companies/Globant.svg"
import { projects as projectList } from "../data/projects"
import { certificates } from "../data/certificates"
import { useLanguage } from "../i18n/LanguageContext"
import { highlights, competencies } from "../i18n/translations"

const companyImages = {
  "Druid Learning": druidLearning,
  "Outlier (Scale AI)": outlier,
  "Gravitate": gravitate,
  "Prosa.ai": prosa,
  "Databricks": databricks,
  "Amazon": amazon,
  "Chattermill": chattermill,
  "EPAM Systems": epam,
  "Globant": globant,
}

const logoCompanies = new Set(["Prosa.ai", "Databricks", "Amazon", "Globant"])

// Memoized Components
const Header = memo(() => {
  const { t } = useLanguage();
  return (
  <div className="text-left lg:mb-8 mb-2">
    <div className="relative group" data-aos="zoom-in-up" data-aos-duration="600">
      <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2 w-full">
        <span className="text-[#0a66c2]">01.</span>
        <span className="text-[#0a66c2]">{t("aboutMe")}</span>
        <span className="h-[1px] flex-1 bg-gradient-to-r from-[#0a66c2]/60 to-transparent ml-2"></span>
      </h2>
    </div>
    <p className="mt-3 max-w-2xl text-sm text-[#666666] sm:text-base">
      {t("aboutTagline")}
    </p>
  </div>
  );
});

const ProfileImage = memo(() => (
  <div className="flex justify-center lg:justify-end">
    <img
      src="/photo.jpg"
      alt="William Mokom Kisob Jr. - Senior AI and Software Engineer"
      className="h-80 w-72 rounded-2xl border border-[#e0dfdc] object-cover object-[center_18%] sm:h-96 sm:w-80"
      loading="lazy"
    />
  </div>
));

const StatCard = memo(({ icon: Icon, color, value, label, description, animation }) => (
  <div data-aos={animation} data-aos-duration={1300} className="relative group">
    <div className="relative z-10 rounded-2xl border border-[#e0dfdc] bg-[#ffffff] p-6 h-full flex flex-col justify-between">
      <div className={`absolute -z-10 inset-0 bg-gradient-to-br ${color} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}></div>
      
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[#e7f3ff]">
          <Icon className="w-8 h-8 text-[#0a66c2]" />
        </div>
        <span 
          className="text-4xl font-bold text-[#191919]"
          data-aos="fade-up-left"
          data-aos-duration="1500"
          data-aos-anchor-placement="top-bottom"
        >
          {value}
        </span>
      </div>

      <div>
        <p 
          className="text-sm uppercase tracking-wider text-[#666666] mb-2"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-anchor-placement="top-bottom"
        >
          {label}
        </p>
        <div className="flex items-center justify-between">
          <p 
            className="text-xs text-[#666666]"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-anchor-placement="top-bottom"
          >
            {description}
          </p>
          <ArrowUpRight className="w-4 h-4 text-[#0a66c2] group-hover:text-[#004182] transition-colors" />
        </div>
      </div>
    </div>
  </div>
));

// Experience Accordion Component with Professional Design
const ExperienceItem = memo(({ title, company, period, achievements, index, isOpen, onToggle }) => {
  const { t } = useLanguage();
  // Determine icon based on title
  const getIcon = () => {
    if (title.toLowerCase().includes('lead') || title.toLowerCase().includes('manager')) {
      return <Briefcase className="w-5 h-5" />;
    } else if (title.toLowerCase().includes('devops') || title.toLowerCase().includes('sre') || title.toLowerCase().includes('platform')) {
      return <Zap className="w-5 h-5" />;
    } else if (title.toLowerCase().includes('engineer')) {
      return <Code className="w-5 h-5" />;
    }
    return <Briefcase className="w-5 h-5" />;
  };

  return (
    <div 
      className="group relative bg-gradient-to-br from-white via-white to-white backdrop-blur-xl rounded-2xl border border-[#e0dfdc] hover:border-[#0a66c2]/30 transition-all duration-300 overflow-hidden shadow-lg hover:shadow-xl hover:shadow-sm"
      data-aos="fade-up"
      data-aos-duration={`${1200 + (index * 100)}`}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a66c2]/0 via-[#0a66c2]/0 to-[#0a66c2]/0 group-hover:from-[#0a66c2]/5 group-hover:via-[#0a66c2]/5 group-hover:to-[#0a66c2]/5 transition-all duration-300"></div>
      
      {/* Left border accent */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#0a66c2] to-[#004182] transition-all duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`}></div>
      
      <button
        onClick={onToggle}
        className="w-full p-5 sm:p-6 flex items-center justify-between text-left hover:bg-[#f3f2ef] transition-all duration-300 relative z-10"
      >
        <div className="flex items-start gap-4 flex-1 min-w-0">
          {/* Icon */}
          <div className="flex-shrink-0 mt-1">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#e7f3ff] to-[#e7f3ff] border border-[#0a66c2]/30 flex items-center justify-center text-[#0a66c2] group-hover:scale-110 transition-transform duration-300">
              {getIcon()}
            </div>
          </div>
          
          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4">
              <div className="flex-1 min-w-0">
                <h4 className="text-lg sm:text-xl font-semibold text-[#191919] mb-1.5 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#0a66c2] group-hover:to-[#004182] transition-all duration-300">
                  {title}
                </h4>
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5 text-[#0a66c2]">
                    <Building2 className="w-4 h-4" />
                    <p className="text-sm font-medium">{company}</p>
                  </div>
                </div>
              </div>
              
              {/* Period Badge */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#e7f3ff] border border-[#0a66c2]/20">
                  <Calendar className="w-3.5 h-3.5 text-[#0a66c2]" />
                  <span className="text-xs font-medium text-[#0a66c2] whitespace-nowrap">{period}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Chevron Icon */}
        <div className="ml-4 flex-shrink-0">
          <div className={`w-10 h-10 rounded-lg bg-[#f3f2ef] border border-[#e0dfdc] flex items-center justify-center transition-all duration-300 ${isOpen ? 'rotate-180 bg-[#e7f3ff] border-[#0a66c2]/20' : 'group-hover:bg-[#e7f3ff]'}`}>
            <ChevronDown className={`w-5 h-5 transition-colors duration-300 ${isOpen ? 'text-[#0a66c2]' : 'text-[#666666]'}`} />
          </div>
        </div>
      </button>
      
      {/* Expanded Content */}
      {isOpen && (
        <div 
          data-expanded-content
          className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 border-t border-[#e0dfdc] relative z-10 animate-in slide-in-from-top-2 duration-300"
        >
          <div className="mt-4 flex flex-col h-full">
            <div className="flex items-center gap-2 mb-5 flex-shrink-0">
              <TrendingUp className="w-4 h-4 text-[#0a66c2]" />
              <h5 className="text-sm font-semibold text-[#666666] uppercase tracking-wide">{t("keyAchievements")}</h5>
            </div>
            <ul className="space-y-3 flex-1">
              {achievements.map((achievement, idx) => (
                <li key={idx} className="flex items-start gap-3 group/item">
                  <div className="flex-shrink-0 mt-1">
                    <CheckCircle2 className="w-5 h-5 text-[#0a66c2] group-hover/item:text-[#0a66c2] transition-colors duration-200" />
                  </div>
                  <p className="text-[#666666] text-sm leading-relaxed flex-1 group-hover/item:text-[#191919] transition-colors duration-200">
                    {achievement}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
});

// Image Carousel Component
const ImageCarousel = memo(({ images, currentIndex, onNext, onPrevious, onDotClick }) => {
  if (!images || images.length === 0) return null;
  if (images.length === 1) {
    return (
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-700"
        style={{
          backgroundImage: `url(${images[0]})`,
          filter: 'blur(0px) brightness(0.75)',
          height: '100%',
          width: '100%',
          objectFit: 'cover'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40"></div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full" style={{ height: '100%', width: '100%' }}>
      {/* Carousel Images - Fixed Height Container */}
      <div className="relative w-full h-full overflow-hidden" style={{ height: '100%', width: '100%' }}>
        {images.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-700 ${
              index === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              filter: 'blur(0px) brightness(0.75)',
              height: '100%',
              width: '100%',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40"></div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      {images.length > 1 && (
        <>
          <button
            onClick={onPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-sm border border-[#e0dfdc] flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={onNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-sm border border-[#e0dfdc] flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Dots Indicator */}
      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => onDotClick(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-[#0a66c2] w-8' 
                  : 'bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
});

// Experience Detail Card - Simplified card style (not modal)
const ExperienceDetailCard = memo(({ experience, position }) => {
  const { t } = useLanguage();
  if (!experience) return null;

  return (
    <div 
      className="w-[700px] max-w-[90vw] bg-white rounded-xl border border-[#e0dfdc] shadow-2xl p-6 animate-card-enter"
            style={{
        position: 'fixed',
        top: position?.top || '50%',
        left: position?.left || 'auto',
        right: position?.right || 'auto',
        transform: position?.transform || 'translateY(-50%)',
        zIndex: 50,
        maxHeight: '80vh',
        overflowY: 'auto',
        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.12)'
      }}
      onMouseEnter={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div className="mb-4 pb-4 border-b border-[#e0dfdc]">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-[#191919] mb-2">
                {experience.title}
              </h3>
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#0a66c2]/60" />
              <p className="text-sm font-semibold text-[#666666]">
                {experience.company}
              </p>
            </div>
            {experience.location && (
              <p className="text-xs text-[#666666] mt-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#0a66c2]/70" />
                {experience.location}
              </p>
            )}
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#e7f3ff] border border-[#0a66c2]/20 flex-shrink-0">
            <Calendar className="w-3.5 h-3.5 text-[#0a66c2]" />
            <span className="text-xs font-semibold text-[#0a66c2] whitespace-nowrap">{experience.period}</span>
          </div>
            </div>
          </div>

      {/* Achievements Section */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-4 h-4 text-[#0a66c2]" />
              <h4 className="text-xs font-semibold text-[#191919] uppercase tracking-wide">{t("keyAchievements")}</h4>
            </div>
        <ul className="space-y-2.5 max-h-[300px] overflow-y-auto custom-scrollbar">
              {experience.achievements.map((achievement, idx) => (
                <li key={idx} className="flex items-start gap-2.5 group/item p-2 rounded-lg hover:bg-[#f3f2ef] transition-colors duration-200">
                  <div className="flex-shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4 text-[#0a66c2] group-hover/item:text-[#0a66c2] transition-colors duration-200" />
                  </div>
              <p className="text-sm text-[#666666] leading-relaxed flex-1 group-hover/item:text-[#191919] transition-colors duration-200">
                    {achievement}
                  </p>
                </li>
              ))}
            </ul>
          </div>

      {/* Tech Stack Section */}
          {experience.techStack && experience.techStack.length > 0 && (
        <div className="pt-4 border-t border-[#e0dfdc]">
              <div className="flex items-center gap-2 mb-3">
            <Code className="w-4 h-4 text-[#0a66c2]" />
                <h4 className="text-xs font-semibold text-[#191919] uppercase tracking-wide">{t("techStack")}</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {experience.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                className="px-2.5 py-1 rounded-full bg-[#e7f3ff] text-xs text-[#0a66c2] font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
    </div>
  );
});

// Timeline Component - Updated to match image style
const TimelineItem = memo(({ experience, index, onMouseEnter, onMouseLeave, isLast }) => {
  // Extract year from period (e.g., "Aug 2024 – Nov 2025" -> "2024")
  const getYear = () => {
    const yearMatch = experience.period.match(/\d{4}/);
    return yearMatch ? yearMatch[0] : '';
  };

  const year = getYear();
  const isEven = index % 2 === 0; // Alternate left/right positioning

  // Get icon based on company/role - Professional icon mapping
  const getCompanyIcon = () => {
    const title = experience.title.toLowerCase();
    const company = experience.company.toLowerCase();
    
    if (title.includes('qa') || title.includes('quality')) {
      return <CheckCircle2 className="w-7 h-7 text-[#0a66c2]" />;
    }
    if (title.includes('ai') || title.includes('data engineer')) {
      return <Brain className="w-7 h-7 text-[#0a66c2]" />;
    }
    if (title.includes('cloud') || title.includes('infrastructure')) {
      return <Cloud className="w-7 h-7 text-[#0a66c2]" />;
    }
    if (title.includes('project') || title.includes('lead')) {
      return <Target className="w-7 h-7 text-[#0a66c2]" />;
    }
    if (title.includes('full-stack') || title.includes('full stack') || title.includes('e-commerce')) {
      return <Layers className="w-7 h-7 text-[#0a66c2]" />;
    }
    if (title.includes('backend')) {
      return <Server className="w-7 h-7 text-[#0a66c2]" />;
    }
    if (title.includes('freelance') || title.includes('web developer')) {
      return <Monitor className="w-7 h-7 text-[#0a66c2]" />;
    }
    return <Briefcase className="w-7 h-7 text-[#0a66c2]" />;
  };

  return (
    <div className="relative flex items-start mb-8">
      {/* Timeline Line - Centered vertical line with professional styling */}
      {!isLast && (
        <div className="absolute left-1/2 top-16 bottom-0 transform -translate-x-1/2 z-0">
          {/* Glow effect */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[4px] -translate-x-1/2 bg-gradient-to-b from-[#0a66c2]/20 via-[#0a66c2]/15 to-transparent blur-sm"></div>
          {/* Main line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#0a66c2]/70 via-[#0a66c2]/60 to-[#0a66c2]/40"></div>
          {/* Inner highlight */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2 bg-gradient-to-b from-white/30 via-[#0a66c2]/50 to-transparent"></div>
        </div>
      )}
      
      {/* Company Image - Rectangular image centered on timeline */}
      <div className="absolute left-1/2 top-2 transform -translate-x-1/2 z-10 w-36 h-20 flex items-center justify-center">
        {/* Outer glow */}
        <div className="absolute inset-0 rounded-lg bg-[#0a66c2]/20 blur-md"></div>
        {/* Shadow ring */}
        <div className="absolute inset-0 rounded-lg border border-[#0a66c2]/40"></div>
        {/* Main image container */}
        <div className="relative w-36 h-20 rounded-lg bg-white shadow-xl overflow-hidden border-2 border-[#0a66c2]/60">
          {/* Company image */}
          {experience.images && experience.images.length > 0 ? (
            <img 
              src={experience.images[0]} 
              alt={experience.company}
              className={`w-full h-full bg-white ${experience.imageFit === "cover" ? "object-cover object-top" : "object-contain object-left-top"}`}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0a66c2]/20 to-[#004182]/20">
              {getCompanyIcon()}
            </div>
          )}
            </div>
          </div>
          
      {/* Card - Alternating left/right */}
      <div className={`w-[calc(50%-6.5rem)] ${isEven ? 'mr-auto pr-8' : 'ml-auto pl-8'}`}>
        <button
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          className="group w-full bg-white rounded-xl border border-[#e0dfdc] shadow-sm p-4 text-left hover:shadow-2xl hover:shadow-[#0a66c2]/30 hover:border-[#0a66c2]/50 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 relative overflow-hidden"
        >
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a66c2]/0 via-[#0a66c2]/0 to-[#0a66c2]/0 group-hover:from-[#0a66c2]/5 group-hover:via-[#0a66c2]/3 group-hover:to-[#0a66c2]/5 transition-all duration-500 rounded-xl"></div>
          
          <div className="relative z-10">
            <div className="space-y-1.5">
              {/* Title */}
              <h4 className="text-base font-semibold text-[#191919] leading-tight group-hover:text-[#0a66c2] transition-colors duration-300">
              {experience.title}
            </h4>
              
              {/* Company and Working Period - Same row */}
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-2">
                  <Building2 className="w-3.5 h-3.5 text-[#0a66c2]/60" />
                  <p className="text-xs font-semibold text-[#666666]">
                {experience.company}
                  </p>
                </div>
                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${
                  isEven 
                    ? 'bg-[#e7f3ff] text-[#0a66c2]' : 'bg-[#e7f3ff] text-[#0a66c2]'
                }`}>
                  <Calendar className="w-3 h-3" />
                  <span>{experience.period}</span>
              </div>
            </div>
          </div>
        </div>
      </button>
      </div>
    </div>
  );
});

const AboutPage = () => {
  const { t } = useLanguage();
  // Memoized calculations
  const { totalProjects, YearExperience } = useMemo(() => {
    const startDate = new Date("2011-07-01");
    const today = new Date();
    const experience = today.getFullYear() - startDate.getFullYear() -
      (today < new Date(today.getFullYear(), startDate.getMonth(), startDate.getDate()) ? 1 : 0);

    return {
      totalProjects: projectList.length,
      YearExperience: experience
    };
  }, []);

  // Experience data with background images (can be single image or array for carousel)
  const experiences = useMemo(() => [
    {
      title: "Senior AI Engineer & Software Architect",
      company: "Druid Learning",
      period: "December 2025 – November 2026",
      techStack: ["Python", "FastAPI", "LLMs", "RAG", "LangChain", "LangGraph", "LiteLLM", "OpenAI", "Claude", "Gemini", "PostgreSQL", "Supabase", "React", "Docker", "AWS", "GCP"],
      achievements: [
        "Architected and developed AI-powered data processing platforms for educational and scientific research, using LLMs, RAG, semantic search, and automated metadata extraction.",
        "Designed a multi-provider AI gateway with intelligent model routing, API key management, usage metering, cost tracking, and rate limiting.",
        "Developed agentic AI workflows integrating language models, document retrieval, external tools, and automated validation.",
        "Implemented retrieval pipelines with document processing, embeddings, vector databases, and context-aware response generation.",
        "Optimized LLM inference costs through model selection, caching, context optimization, and cost-quality evaluation.",
        "Evaluated multimodal models, including NVIDIA Cosmos, FLUX, Wan, and CogVideoX, for inference performance, output quality, GPU requirements, and infrastructure cost.",
        "Developed and deployed cloud-native applications with Python, FastAPI, React, PostgreSQL, Supabase, Docker, AWS, and GCP.",
        "Worked with technical leaders, enterprise clients, and stakeholders on architecture, engineering strategy, and AI product roadmaps."
      ]
    },
    {
      title: "AI Evaluation & Prompt Engineer",
      company: "Outlier (Scale AI)",
      period: "June 2025 – November 2026",
      location: "Part-time, Freelance",
      techStack: ["Python", "JavaScript", "TypeScript", "LLMs", "Prompt Engineering", "AI Evaluation", "RLHF", "JSON", "Pytest"],
      achievements: [
        "Designed and optimized structured prompts for large language models, focused on reasoning accuracy, response quality, and instruction adherence.",
        "Evaluated AI-generated code across Python, JavaScript, and TypeScript for functional correctness, security, performance, and maintainability.",
        "Developed domain-specific evaluation rubrics, benchmark tasks, and reference solutions for software engineering and technical reasoning.",
        "Ran comparative model evaluations to identify hallucinations, logical inconsistencies, and reasoning limitations.",
        "Reviewed and refined AI training datasets and gave structured technical feedback to improve reliability and output quality.",
        "Built Python automation for response validation, evaluation scoring, and dataset quality assurance."
      ]
    },
    {
      title: "Senior Data Engineer",
      company: "Gravitate",
      period: "August 2024 – November 2025",
      location: "Contract",
      techStack: ["Python", "SQL", "Apache Airflow", "Apache Spark", "Pandas", "NumPy", "Snowflake", "PostgreSQL", "Amazon S3", "AWS", "Docker", "React"],
      achievements: [
        "Designed and maintained scalable ETL pipelines integrating external APIs, web scraping, cloud storage, and structured datasets for real estate analytics.",
        "Developed automated ingestion, transformation, and orchestration workflows for large-scale analytical applications.",
        "Implemented data modeling and SQL optimization to improve processing efficiency, query performance, and reporting.",
        "Designed cloud data warehouse solutions for business intelligence, analytics, and automated reporting.",
        "Established automated data quality checks, validation, pipeline monitoring, and error recovery.",
        "Developed data infrastructure for AI-powered analytics, automated investment analysis, and natural language queries.",
        "Built backend computation services and interactive analytics applications for real-time ROI, cash flow, and business insights."
      ]
    },
    {
      title: "Senior AI & Backend Engineer",
      company: "Prosa.ai",
      period: "January 2023 – July 2024",
      techStack: ["Python", "FastAPI", "Django", "PyTorch", "Hugging Face", "NLP", "OpenAI", "Node.js", "PostgreSQL", "Redis", "Docker", "Kubernetes", "AWS"],
      achievements: [
        "Designed AI-powered backend services for conversational AI, natural language processing, and business automation.",
        "Integrated machine learning models and large language model APIs into production applications.",
        "Developed asynchronous Python services and REST APIs for inference, document processing, and automated workflows.",
        "Modernized legacy applications with a microservices architecture and containerized deployment.",
        "Implemented semantic search, text classification, and automated information extraction.",
        "Established automated testing, application monitoring, and CI/CD pipelines.",
        "Worked with AI researchers, product managers, and engineering teams to deliver production intelligent software."
      ]
    },
    {
      title: "Data Engineering Consultant",
      company: "Databricks",
      period: "February 2022 – December 2023",
      location: "Part-time, Contract",
      techStack: ["Python", "PySpark", "SQL", "Databricks", "Delta Lake", "Apache Spark", "Apache Airflow", "Pandas", "AWS S3", "Azure", "Docker"],
      achievements: [
        "Designed and optimized ETL and ELT pipelines with Python, SQL, and Apache Spark for structured and unstructured datasets.",
        "Developed distributed processing workflows on Databricks and Delta Lake for analytics and business intelligence.",
        "Implemented data lakehouse architectures to improve accessibility, processing efficiency, and storage management.",
        "Built automated validation, transformation, and quality monitoring so data stayed consistent across sources.",
        "Optimized Spark jobs, SQL queries, and partitioning to improve distributed processing and infrastructure efficiency.",
        "Integrated cloud storage, external APIs, and analytical platforms into centralized processing workflows.",
        "Implemented workflow orchestration, pipeline monitoring, and automated error recovery."
      ]
    },
    {
      title: "Software Development Engineer",
      company: "Amazon",
      period: "March 2020 – December 2022",
      techStack: ["Python", "Java", "TypeScript", "AWS Lambda", "Amazon EC2", "DynamoDB", "Amazon S3", "SQS", "PostgreSQL", "Docker", "Kubernetes", "Terraform", "CI/CD"],
      achievements: [
        "Designed scalable backend services for distributed, cloud-native application architectures.",
        "Implemented event-driven systems and asynchronous processing for high-volume workloads.",
        "Developed APIs and microservices with an emphasis on availability, fault tolerance, security, and maintainability.",
        "Optimized performance through database access, caching, and distributed processing.",
        "Implemented infrastructure automation, cloud deployments, and continuous integration and delivery.",
        "Established operational monitoring, automated testing, and incident investigation practices.",
        "Joined architectural design discussions, technical documentation, code reviews, and cross-functional engineering work."
      ]
    },
    {
      title: "Backend Software Engineer",
      company: "Chattermill",
      period: "June 2017 – February 2020",
      techStack: ["Python", "Django", "Flask", "Node.js", "PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "Celery", "RabbitMQ", "Docker", "AWS"],
      achievements: [
        "Developed and maintained backend applications for customer analytics, automated data processing, and reporting.",
        "Designed RESTful APIs and database-driven services for structured and unstructured data ingestion.",
        "Implemented background processing, task queues, caching, and asynchronous workflows.",
        "Integrated search and analytics with Elasticsearch and relational databases.",
        "Optimized database queries and backend processing to improve responsiveness and scale.",
        "Implemented automated testing, deployment pipelines, and application monitoring.",
        "Worked with frontend engineers and product teams on data-driven features."
      ]
    },
    {
      title: "Full-Stack Software Engineer",
      company: "EPAM Systems",
      period: "September 2014 – May 2017",
      techStack: ["JavaScript", "React", "AngularJS", "Node.js", "Express.js", "Python", "Django", "PostgreSQL", "MySQL", "HTML5", "CSS3", "Git", "Jenkins"],
      achievements: [
        "Developed enterprise web applications with modern JavaScript frameworks and scalable backend technologies.",
        "Designed RESTful APIs, database integrations, and reusable components for business requirements.",
        "Implemented responsive interfaces, authentication workflows, and third-party integrations.",
        "Optimized frontend performance and backend database operations.",
        "Joined software architecture discussions, technical planning, and application modernization.",
        "Worked with distributed development teams, QA, designers, and business stakeholders.",
        "Supported automated testing, continuous integration, deployment, and production maintenance."
      ]
    },
    {
      title: "Software Developer",
      company: "Globant",
      period: "July 2011 – August 2014",
      techStack: ["PHP", "Java", "JavaScript", "MySQL", "PostgreSQL", "HTML", "CSS", "jQuery", "Git", "Linux"],
      achievements: [
        "Developed and maintained database-driven web applications and enterprise business solutions.",
        "Implemented backend logic, frontend interfaces, and relational database integrations.",
        "Built reusable components and integrated third-party APIs into existing applications.",
        "Developed responsive interfaces with JavaScript, HTML, CSS, and jQuery.",
        "Optimized SQL queries, resolved defects, and supported maintenance.",
        "Worked with development teams and business stakeholders through the software development lifecycle."
      ]
    },
  ].map((role) => ({
    ...role,
    ...(companyImages[role.company]
      ? { images: [companyImages[role.company]], imageFit: logoCompanies.has(role.company) ? "contain" : "cover" }
      : {}),
  })), []);


  const visibleExperiences = experiences;

  // Modal state for experience details
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedExperienceIndex, setSelectedExperienceIndex] = useState(0);
  const [modalPosition, setModalPosition] = useState({ top: '50%', left: '32px', right: 'auto', transform: 'translateY(-50%)' });
  const cardRefs = useRef(experiences.map(() => React.createRef()));
  const hideCardTimeoutRef = useRef(null);

  // Calculate minimum height needed to display all companies in timeline
  // Header: ~68px (mb-6 + h4 + p) + Padding: ~48px (p-5 sm:p-6) + Items: 9 × ~60px + Gaps: 8 × 32px + Extra bottom space
  // Maximum 9 items without scrollbar, more than 9 will show scrollbar
  const minHeightForAllCompanies = useMemo(() => {
    const headerHeight = 68; // mb-6 (24px) + h4 (28px) + p (16px)
    const paddingHeight = 48; // p-5 sm:p-6 top and bottom
    const itemHeight = 60; // Each timeline item approximate height (reduced for compact design)
    const gapHeight = 32; // mb-8 (2rem = 32px)
    const extraBottomSpace = 8; // Extra space at bottom to ensure last item is fully visible
    const maxItemsWithoutScroll = 9; // Maximum items to display without scrollbar
    const itemsToCalculate = Math.min(experiences.length, maxItemsWithoutScroll);
    const totalItemsHeight = itemsToCalculate * itemHeight;
    const totalGapsHeight = (itemsToCalculate - 1) * gapHeight;
    return headerHeight + paddingHeight + totalItemsHeight + totalGapsHeight + extraBottomSpace;
  }, [experiences.length]);

  // Hide card on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (isModalOpen) {
        // Clear any pending hide timeout
        if (hideCardTimeoutRef.current) {
          clearTimeout(hideCardTimeoutRef.current);
          hideCardTimeoutRef.current = null;
        }
        // Hide the card immediately when scrolling
        setIsModalOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isModalOpen]);

  // Optimized AOS initialization
  useEffect(() => {
    const initAOS = () => {
      AOS.init({
        once: false, 
      });
    };

    initAOS();
    
    // Debounced resize handler
    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(initAOS, 250);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimer);
    };
  }, []);

  // Memoized stats data
  const statsData = useMemo(() => [
    {
      icon: Code,
      color: "from-[#004182] to-[#0a66c2]",
      value: totalProjects,
      label: t("totalProjects"),
      description: t("totalProjectsHint"),
      animation: "fade-right",
    },
    {
      icon: Building2,
      color: "from-[#0a66c2] to-[#004182]",
      value: experiences.length,
      label: t("organizations"),
      description: t("organizationsHint"),
      animation: "fade-up",
    },
    {
      icon: Globe,
      color: "from-[#004182] to-[#0a66c2]",
      value: YearExperience,
      label: t("years"),
      description: t("yearsHint"),
      animation: "fade-left",
    },
  ], [totalProjects, experiences.length, YearExperience, t]);

  return (
    <div
      className="h-auto pb-[10%] text-[#191919] overflow-hidden px-[5%] sm:px-[5%] lg:px-[10%] mt-10 sm-mt-0" 
      id="About"
    >
      <Header />

      <div className="w-full mx-auto pt-8 sm:pt-12 relative">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <div data-aos="fade-right" data-aos-duration="1000">
              <div className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-[#0a66c2]">
                {t("locationLabel")}
              </div>
              
            </div>
            
            <div className="space-y-4">
              <p 
                className="text-base sm:text-lg text-[#434343] leading-relaxed"
                data-aos="fade-right"
                data-aos-duration="1500"
              >
                {t("bio1")}
              </p>
              
              <p 
                className="text-base text-[#666666] leading-relaxed"
                data-aos="fade-right"
                data-aos-duration="1600"
              >
                {t("bio2")}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 justify-center lg:justify-start" data-aos="fade-up" data-aos-duration="1400">
              {competencies.en.map((item) => (
                <span key={item} className="px-3 py-1 rounded-full bg-[#e7f3ff] text-xs font-medium text-[#0a66c2]">
                  {item}
                </span>
              ))}
            </div>

      <div className="border-l-2 border-[#0a66c2] pl-4 my-6">
        <blockquote className="text-[#434343] text-sm leading-relaxed">
          “{t("quote")}”
        </blockquote>
      </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 lg:gap-4 lg:px-0 w-full">
              <a href="/William-Kisob.pdf" download="William-Kisob.pdf" className="w-full lg:w-auto">
              <button 
                data-aos="fade-up"
                data-aos-duration="800"
                className="w-full lg:w-auto px-5 py-2.5 rounded-full bg-[#0a66c2] text-[#ffffff] text-sm font-medium transition-colors hover:bg-[#004182] flex items-center justify-center lg:justify-start gap-2"
              >
                <FileText className="w-4 h-4 sm:w-5 sm:h-5" /> {t("downloadCv")}
              </button>
              </a>
              <a href="#Portofolio" className="w-full lg:w-auto">
              <button 
                data-aos="fade-up"
                data-aos-duration="1000"
                className="w-full lg:w-auto px-5 py-2.5 rounded-full border border-[#0a66c2] bg-white text-[#0a66c2] text-sm font-semibold transition-colors hover:bg-[#e7f3ff] flex items-center justify-center lg:justify-start gap-2"
              >
                <Code className="w-4 h-4 sm:w-5 sm:h-5" /> {t("viewProjects")}
              </button>
              </a>
            </div>
          </div>

          <ProfileImage />
        </div>

        <a href="#Portofolio">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 cursor-pointer">
            {statsData.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
        </a>

        {/* Professional Experience Section */}
        <div className="mt-24 space-y-16">
          <div className="text-center space-y-4" data-aos="fade-up" data-aos-duration="1000">
            <div className="inline-flex items-center gap-4">
              <div className="h-px w-16 bg-gradient-to-r from-transparent via-[#0a66c2] to-[#0a66c2]"></div>
              <div className="p-3 rounded-full bg-gradient-to-br from-[#004182]/20 to-[#0a66c2]/20 border border-[#0a66c2]/30">
                <Briefcase className="w-6 h-6 text-[#0a66c2]" />
              </div>
              <div className="h-px w-16 bg-gradient-to-l from-transparent via-[#0a66c2] to-[#004182]"></div>
            </div>
            <h3 
              className="text-[32px] sm:text-[44px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#004182] to-[#0a66c2] tracking-tight"
            >
              {t("experience")}
            </h3>
            <p className="text-[#666666] text-sm sm:text-base max-w-2xl mx-auto">
              {t("experienceHint")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-6xl mx-auto">
            {highlights.en.map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-xl border border-[#e0dfdc] bg-white p-4">
                <CheckCircle2 className="w-4 h-4 text-[#0a66c2] mt-0.5 flex-shrink-0" />
                <p className="text-sm text-[#666666] leading-relaxed">{item}</p>
              </div>
            ))}
          </div>

          {/* Timeline Layout - Full width, centered */}
          <div className="relative max-w-6xl mx-auto px-4 sm:px-8" data-aos="fade-up" data-aos-duration="1000">
            <div className="relative">
              {/* Timeline Items */}
              <div className="relative space-y-0 pt-4">
                {visibleExperiences.map((exp, index) => {
                  const isEven = index % 2 === 0;
                  return (
                    <div key={index} ref={cardRefs.current[index]}>
                    <TimelineItem
                      experience={exp}
                      index={index}
                        onMouseEnter={() => {
                          // Clear any pending hide timeout
                          if (hideCardTimeoutRef.current) {
                            clearTimeout(hideCardTimeoutRef.current);
                            hideCardTimeoutRef.current = null;
                          }
                          
                          setSelectedExperienceIndex(index);
                          setIsModalOpen(true);
                          // Position card 10px from button horizontally
                          // Card start point should align with button start point in Y axis
                          setTimeout(() => {
                            if (cardRefs.current[index]?.current) {
                              // Find the button element within the ref
                              const wrapper = cardRefs.current[index].current;
                              const button = wrapper.querySelector('button');
                              if (!button) return;
                              
                              const rect = button.getBoundingClientRect();
                              const modalWidth = 700;
                              const gap = 30; // 30px gap from button
                              
                              let left, right;
                              if (isEven) {
                                // Left side button: card appears 10px from button's right side
                                left = `${rect.right + gap}px`;
                                right = 'auto';
                              } else {
                                // Right side button: card appears 10px from button's left side
                                // Card's right edge should be 10px from button's left edge
                                left = `${rect.left - modalWidth - gap}px`;
                                right = 'auto';
                              }
                              
                              // Card top should align with button top (start point in Y)
                              const top = `${rect.top}px`;
                              
                              setModalPosition({ top, left, right, transform: 'translateY(0)' });
                            }
                          }, 0);
                        }}
                        onMouseLeave={() => {
                          // Delay hiding the card by 0.5 seconds
                          hideCardTimeoutRef.current = setTimeout(() => {
                            setIsModalOpen(false);
                            hideCardTimeoutRef.current = null;
                          }, 500);
                        }}
                      isLast={index === experiences.length - 1}
                    />
                    </div>
                  );
                })}
                </div>
              </div>
            </div>
            
          {/* Experience Details Card - Shows on hover */}
          {isModalOpen && (
            <div
              onMouseEnter={() => {
                // Clear any pending hide timeout when hovering over card
                if (hideCardTimeoutRef.current) {
                  clearTimeout(hideCardTimeoutRef.current);
                  hideCardTimeoutRef.current = null;
                }
                setIsModalOpen(true);
              }}
              onMouseLeave={() => {
                // Delay hiding the card by 0.5 seconds
                hideCardTimeoutRef.current = setTimeout(() => {
                  setIsModalOpen(false);
                  hideCardTimeoutRef.current = null;
                }, 500);
              }}
            >
              <ExperienceDetailCard 
                experience={visibleExperiences[selectedExperienceIndex]} 
                position={modalPosition}
              />
              </div>
          )}

          <section className="mt-20 rounded-2xl border border-[#e0dfdc] bg-[#ffffff] p-6 sm:p-8" data-aos="fade-up" data-aos-duration="1000">
            <h3 className="font-serif text-3xl text-[#191919]">{t("educationLanguages")}</h3>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#e0dfdc] bg-[#f3f2ef] px-5 py-4">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#0a66c2]">{t("education")}</p>
                <p className="mt-3 text-[#191919] leading-snug">{t("degree")}</p>
                <p className="mt-2 text-sm text-[#434343]">{t("school")}</p>
                <p className="mt-1 text-sm text-[#666666]">{t("schoolDetail")}</p>
              </div>
              <div className="rounded-xl border border-[#e0dfdc] bg-[#f3f2ef] px-5 py-4">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#0a66c2]">{t("languages")}</p>
                <p className="mt-3 text-[#191919]">{t("englishName")}</p>
                <p className="mt-2 text-sm text-[#666666]">{t("englishLevel")}</p>
              </div>
            </div>
            <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.16em] text-[#0a66c2]">{t("certificates")}</p>
            <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {certificates.map((certificate) => (
                <li key={certificate.id} className="rounded-xl border border-[#e0dfdc] bg-[#f3f2ef] px-5 py-4">
                  <p className="text-xs text-[#666666]">{certificate.date}</p>
                  <p className="mt-2 text-[#191919] leading-snug">{certificate.title}</p>
                  <p className="mt-1 text-sm text-[#666666]">{certificate.issuer}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

      </div>
    </div>
  );
};

export default memo(AboutPage);
