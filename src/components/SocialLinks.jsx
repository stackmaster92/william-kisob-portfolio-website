import { useEffect } from "react";
import {
  Linkedin,
  Mail,
  Phone,
  ExternalLink,
} from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useLanguage } from "../i18n/LanguageContext";

const socialLinks = [
  {
    name: "LinkedIn",
    displayName: "LinkedIn",
    subText: "linkedin.com/in/william-kisob-079993451",
    icon: Linkedin,
    url: "https://www.linkedin.com/in/william-kisob-079993451",
    color: "#0a66c2",
    gradient: "from-[#0a66c2] to-[#004182]",
    isPrimary: true,
  },
  {
    name: "Email",
    displayName: "Email",
    subText: "William.techlogic@gmail.com",
    icon: Mail,
    url: "mailto:William.techlogic@gmail.com",
    color: "#0a66c2",
    gradient: "from-[#0a66c2] to-[#004182]",
  },
  {
    name: "Phone",
    displayName: "Phone",
    subText: "+1 (443) 530-4763",
    icon: Phone,
    url: "tel:+14435304763",
    color: "#057642",
    gradient: "from-[#057642] to-[#057642]",
  },
];

const SocialLinks = () => {
  const { t } = useLanguage();
  const linkedIn = socialLinks.find((link) => link.isPrimary);
  const otherLinks = socialLinks.filter((link) => !link.isPrimary);

  useEffect(() => {
    AOS.init({
      offset: 10,
     
    });
  }, []);

  return (
    <div className="w-full rounded-2xl">
      <h3
        className="text-xl font-semibold text-[#191919] mb-6 flex items-center gap-2"
        data-aos="fade-down" 
      >
        <span className="inline-block w-8 h-1 bg-[#0a66c2] rounded-full"></span>
        {t("connect")}
      </h3>

      <div className="flex flex-col gap-4">
        {/* LinkedIn - Primary Row */}
        <a
          href={linkedIn.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-between p-4 rounded-lg 
                     bg-[#f3f2ef] border border-[#e0dfdc] overflow-hidden
                     hover:border-[#0a66c2] transition-all duration-500"
          data-aos="fade-up"
          data-aos-delay="100" 
        >
          {/* Hover Gradient Background */}
          <div
            className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500
                       bg-gradient-to-r ${linkedIn.gradient}`}
          />

          {/* Content Container */}
          <div className="relative flex min-w-0 items-center gap-4">
            {/* Icon Container */}
            <div className="relative flex items-center justify-center">
              <div
                className="absolute inset-0 opacity-20 rounded-md transition-all duration-500
                               group-hover:scale-110 group-hover:opacity-30"
                style={{ backgroundColor: linkedIn.color }}
              />
              <div className="relative p-2 rounded-md">
                <linkedIn.icon
                  className="w-6 h-6 transition-all duration-500 group-hover:scale-105"
                  style={{ color: linkedIn.color }}
                />
              </div>
            </div>

            {/* Text Container */}
            <div className="flex min-w-0 flex-col">
              <span className="text-lg font-bold pt-[0.2rem] text-[#191919] tracking-tight leading-none group-hover:text-[#0a66c2] transition-colors duration-300">
                {linkedIn.displayName}
              </span>
              <span className="truncate text-sm text-[#666666] group-hover:text-[#191919] transition-colors duration-300">
                {linkedIn.subText}
              </span>
            </div>
          </div>

          {/* External Link */}
          <ExternalLink
            className="relative w-5 h-5 text-gray-500 group-hover:text-[#0a66c2]
                       opacity-0 group-hover:opacity-100 transition-all duration-300
                       transform group-hover:translate-x-0 -translate-x-1"
          />

          {/* Shine Effect */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none overflow-hidden">
            <div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent
                               translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"
            />
          </div>
        </a>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {otherLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-3 p-4 rounded-xl 
                               bg-[#f3f2ef] border border-[#e0dfdc] overflow-hidden
                               hover:border-[#0a66c2] transition-all duration-500"
              data-aos="fade-up" 
              data-aos-delay={200 + index * 100} 
            >
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500
                                     bg-gradient-to-r ${link.gradient}`}
              />

              <div className="relative flex items-center justify-center">
                <div
                  className="absolute inset-0 opacity-20 rounded-lg transition-all duration-500
                                       group-hover:scale-125 group-hover:opacity-30"
                  style={{ backgroundColor: link.color }}
                />
                <div className="relative p-2 rounded-lg">
                  <link.icon
                    className="w-5 h-5 transition-all duration-500 group-hover:scale-110"
                    style={{ color: link.color }}
                  />
                </div>
              </div>

              {/* Text Container */}
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-bold text-[#191919] group-hover:text-[#0a66c2] transition-colors duration-300">
                  {link.displayName}
                </span>
                <span className="text-xs text-[#666666] truncate group-hover:text-[#191919] transition-colors duration-300">
                  {link.subText}
                </span>
              </div>

              <ExternalLink
                className="w-4 h-4 text-gray-500 group-hover:text-[#0a66c2] ml-auto
                                       opacity-0 group-hover:opacity-100 transition-all duration-300
                                       transform group-hover:translate-x-0 -translate-x-2"
              />

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none overflow-hidden">
                <div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent
                                       translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SocialLinks;