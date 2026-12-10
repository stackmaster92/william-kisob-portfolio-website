import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const CardProject = ({ Img, Title, Description, Company, Period, Link: ProjectLink, id, ImageFit = "cover" }) => {
  const { t } = useLanguage();
  const handleLiveDemo = (e) => {
    if (!ProjectLink) {
      e.preventDefault();
      alert("Live demo link is not available");
    }
  };
  
  const handleDetails = (e) => {
    if (!id) {
      e.preventDefault();
      alert("Project details are not available");
    }
  };
  

  return (
    <div className="group relative w-full h-full flex">
      <div className="relative overflow-hidden rounded-xl border border-[#e0dfdc] bg-white shadow-sm hover:shadow-md flex flex-col h-full w-full transition-shadow">
        <div className="relative p-5 z-10 flex flex-col h-full">
          <div className="relative overflow-hidden rounded-lg h-48 flex-shrink-0 bg-[#f3f6f8]">
            <img
              src={Img}
              alt={Company || Title}
              className={`w-full h-full ${ImageFit === "contain" ? "object-contain p-6" : "object-cover object-top"}`}
            />
          </div>
          
          <div className="mt-4 space-y-3 flex flex-col flex-grow">
            <h3 className="text-xl font-semibold text-[#191919]">
              {Title}
            </h3>
            {(Company || Period) && (
              <p className="text-sm font-medium text-[#0a66c2]">
                {[Company, Period].filter(Boolean).join(" · ")}
              </p>
            )}
            
            <p className="text-[#666666] text-sm leading-relaxed line-clamp-3 flex-grow">
              {Description}
            </p>
            
            <div className={`pt-4 flex items-center mt-auto ${ProjectLink ? "justify-between" : "justify-end"}`}>
              {ProjectLink && (
                <a
                  href={ProjectLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleLiveDemo}
                  className="inline-flex items-center space-x-2 text-[#0a66c2] hover:underline transition-colors duration-200"
                >
                  <span className="text-sm font-semibold">{t("liveDemo")}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}

              {id ? (
                <Link
                  to={`/project/${id}`}
                  onClick={handleDetails}
                  className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[#0a66c2] text-white font-semibold transition-colors hover:bg-[#004182]"
                >
                  <span className="text-sm">{t("details")}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardProject;
