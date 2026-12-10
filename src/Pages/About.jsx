import React, { useEffect, memo, useMemo, useState } from "react"
import { FileText, Code, Globe, ArrowUpRight, Building2, ChevronLeft, ChevronRight } from "lucide-react"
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

const CompanySlider = memo(({ slides }) => {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = slides.length

  useEffect(() => {
    if (paused || count < 2) return undefined
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % count)
    }, 4500)
    return () => clearInterval(timer)
  }, [paused, count])

  if (count === 0) return null

  const slide = slides[index]
  const showPrevious = () => setIndex((current) => (current - 1 + count) % count)
  const showNext = () => setIndex((current) => (current + 1) % count)

  return (
    <div
      className="w-full max-w-md justify-self-center lg:justify-self-end"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="overflow-hidden rounded-xl border border-[#e0dfdc] bg-white shadow-sm">
        <div className="relative h-56 bg-[#f3f6f8] sm:h-64">
          <img
            src={slide.image}
            alt={slide.company}
            className={`h-full w-full ${slide.fit === "contain" ? "object-contain p-10" : "object-cover object-top"}`}
          />
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Previous company"
            className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#e0dfdc] bg-white text-[#191919] shadow-sm transition-colors hover:border-[#0a66c2] hover:text-[#0a66c2]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={showNext}
            aria-label="Next company"
            className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#e0dfdc] bg-white text-[#191919] shadow-sm transition-colors hover:border-[#0a66c2] hover:text-[#0a66c2]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <div className="border-t border-[#e0dfdc] px-5 py-4">
          <p className="text-sm font-semibold text-[#191919]">{slide.company}</p>
          <p className="mt-1 text-sm text-[#0a66c2]">{slide.title}</p>
          <p className="mt-1 text-xs text-[#666666]">
            {slide.period}
            {slide.location ? ` · ${slide.location}` : ""}
          </p>
          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Companies">
              {slides.map((item, itemIndex) => (
                <button
                  key={item.company}
                  type="button"
                  role="tab"
                  aria-label={item.company}
                  aria-selected={itemIndex === index}
                  onClick={() => setIndex(itemIndex)}
                  className={`h-1.5 rounded-full transition-all ${itemIndex === index ? "w-5 bg-[#0a66c2]" : "w-1.5 bg-[#e0dfdc]"}`}
                />
              ))}
            </div>
            <p className="shrink-0 text-xs text-[#666666]">{index + 1} / {count}</p>
          </div>
        </div>
      </div>
    </div>
  )
})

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
  ], []);

  const companySlides = useMemo(() => experiences
    .filter((role) => companyImages[role.company])
    .map((role) => ({
      company: role.company,
      title: role.title,
      period: role.period,
      location: role.location,
      image: companyImages[role.company],
      fit: logoCompanies.has(role.company) ? "contain" : "cover",
    })), [experiences]);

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

          <CompanySlider slides={companySlides} />
        </div>

        <a href="#Portofolio">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 cursor-pointer">
            {statsData.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
        </a>

        <div className="mt-24">
          <div data-aos="fade-up" data-aos-duration="1000">
            <h3 className="flex items-center gap-2 text-xl font-bold md:text-2xl">
              <span className="text-[#0a66c2]">{t("experience")}</span>
              <span className="ml-2 h-px flex-1 bg-gradient-to-r from-[#0a66c2]/60 to-transparent"></span>
            </h3>
            <p className="mt-3 max-w-2xl text-sm text-[#666666] sm:text-base">
              {t("experienceHint")}
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-x-10 gap-y-3 md:grid-cols-2">
            {highlights.en.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#434343]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0a66c2]" />
                {item}
              </li>
            ))}
          </ul>

          <ol className="mt-12 border-t border-[#e0dfdc]">
            {experiences.map((role) => (
              <li key={role.company + role.period} className="grid gap-3 border-b border-[#e0dfdc] py-8 md:grid-cols-[15rem_1fr] md:gap-10">
                <div>
                  <p className="text-sm font-medium text-[#191919]">{role.period}</p>
                  {role.location && (
                    <p className="mt-1 text-sm text-[#666666]">{role.location}</p>
                  )}
                </div>
                <div>
                  <h4 className="text-lg font-semibold leading-snug text-[#191919]">{role.title}</h4>
                  <p className="mt-1 text-sm font-medium text-[#0a66c2]">{role.company}</p>
                  <ul className="mt-4 space-y-2">
                    {role.achievements.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#434343]">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#666666]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  {role.techStack?.length > 0 && (
                    <p className="mt-4 text-sm leading-relaxed text-[#666666]">
                      {role.techStack.join(" · ")}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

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
  );
};

export default memo(AboutPage);
