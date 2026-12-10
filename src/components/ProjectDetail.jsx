import React, { useEffect } from "react";
import { projects as staticProjects } from "../data/projects";
import { useLanguage } from "../i18n/LanguageContext";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ChevronRight } from "lucide-react";

const ProjectDetails = () => {
  const { id } = useParams();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const project = staticProjects.find((p) => String(p.id) === id);
  const goToProjects = () => {
    navigate({ pathname: "/", hash: "#Portofolio" });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#f3f2ef] flex items-center justify-center px-6">
        <div className="text-center space-y-6">
          <h2 className="font-serif text-2xl md:text-3xl text-[#191919]">This project is not available.</h2>
          <button
            type="button"
            onClick={goToProjects}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0a66c2] text-white hover:bg-[#004182]"
          >
            <ArrowLeft className="w-4 h-4" />
            {t("back")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f3f2ef] px-4 md:px-6 py-8 md:py-12">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-5 text-sm text-[#666666]">
          <button
            type="button"
            onClick={goToProjects}
            className="inline-flex items-center gap-2 rounded-full border border-[#e0dfdc] bg-white px-4 py-2 font-medium text-[#191919] hover:border-[#0a66c2] hover:text-[#0a66c2]"
          >
            <ArrowLeft className="w-4 h-4" />
            {t("back")}
          </button>
          <button type="button" onClick={goToProjects} className="hover:text-[#0a66c2] hover:underline">
            {t("projects")}
          </button>
          <ChevronRight className="w-4 h-4" />
          <span className="text-[#191919] truncate">{project.Title}</span>
        </div>

        <article className="overflow-hidden rounded-xl border border-[#e0dfdc] bg-white shadow-sm">
          <div className="h-1 bg-[#0a66c2]" />
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 p-6 md:p-10 items-start">
            <div className="lg:col-span-6">
              {project.Company && (
                <p className="text-sm font-semibold text-[#0a66c2]">
                  {project.Company}
                </p>
              )}
              {project.Period && (
                <p className="mt-1 text-sm text-[#666666]">{project.Period}</p>
              )}
              <h1 className="font-serif text-3xl md:text-4xl text-[#191919] mt-3 leading-tight">
                {project.Title}
              </h1>
              <p className="mt-5 text-base text-[#434343] leading-relaxed">
                {project.Description}
              </p>

              <h2 className="mt-8 text-sm font-semibold text-[#191919]">
                {t("technologies")}
              </h2>
              {project.TechStack?.length > 0 ? (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.TechStack.map((tech) => (
                    <li key={tech} className="rounded-full bg-[#e7f3ff] px-3 py-1.5 text-sm font-medium text-[#0a66c2]">
                      {tech}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-[#666666]">{t("noTechnologies")}</p>
              )}
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-lg border border-[#e0dfdc] bg-[#f3f2ef]">
                <img
                  src={project.Img}
                  alt={project.Company || project.Title}
                  className={`w-full aspect-[4/3] bg-[#f3f6f8] ${project.ImageFit === "contain" ? "object-contain p-10" : "object-cover object-top"}`}
                />
              </div>
            </div>

            <div className="lg:col-span-12 rounded-lg border border-[#e0dfdc] bg-[#f3f2ef] p-5 md:p-6">
              <h2 className="text-sm font-semibold text-[#191919]">
                {t("features")}
              </h2>
              {project.Features?.length > 0 ? (
                <ul className="mt-4 space-y-3">
                  {project.Features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm md:text-base text-[#434343] leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0a66c2]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm text-[#666666]">{t("noFeatures")}</p>
              )}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default ProjectDetails;
