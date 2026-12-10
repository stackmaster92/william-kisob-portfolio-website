import React, { useEffect, memo } from "react"
import { Mail, Phone, ArrowUpRight, MapPin, Linkedin } from "lucide-react"
import AOS from 'aos'
import 'aos/dist/aos.css'
import { useLanguage } from "../i18n/LanguageContext"

const Home = () => {
  const { t } = useLanguage();

  useEffect(() => {
    AOS.init({ once: true, offset: 10 });
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden px-[5%] lg:px-[10%] pt-24 pb-16" id="Home">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/hero-ai-background.jpg"
          alt=""
          className="h-full w-full object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f3f2ef] via-[#f3f2ef]/85 to-[#f3f2ef]/30 lg:bg-gradient-to-r lg:from-[#f3f2ef] lg:via-[#f3f2ef]/88 lg:to-[#f3f2ef]/15" />
      </div>
      <div className="relative mx-auto flex min-h-[calc(100vh-8rem)] max-w-6xl flex-col items-center justify-center gap-14 lg:flex-row lg:items-center lg:justify-between">
        <div className="w-full max-w-xl space-y-7" data-aos="fade-up" data-aos-duration="700">
          <div className="space-y-3">
            <h1 className="font-serif text-5xl font-medium leading-[1.05] tracking-tight text-[#191919] sm:text-6xl">
              William Kisob
            </h1>
            <p className="text-lg font-medium text-[#191919] sm:text-xl">
              {t("role")}
            </p>
            <p className="flex items-center gap-2 text-sm text-[#666666]">
              <MapPin className="h-4 w-4 shrink-0 text-[#0a66c2]" />
              {t("locationLabel")}
            </p>
          </div>

          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#434343] sm:text-base">
            {t("roleLine").split(" • ").map((area, index) => (
              <span key={area} className="inline-flex items-center gap-2">
                {index > 0 && <span aria-hidden="true" className="text-[#0a66c2]">·</span>}
                {area}
              </span>
            ))}
          </p>

          <p className="text-sm text-[#666666]">{t("ready")}</p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#Portofolio"
              className="inline-flex items-center gap-2 rounded-full bg-[#0a66c2] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004182]"
            >
              {t("viewProjects")}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#Contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#0a66c2] bg-white px-5 py-2.5 text-sm font-semibold text-[#0a66c2] transition-colors hover:bg-[#e7f3ff]"
            >
              {t("contact")}
            </a>
          </div>

          <div className="flex flex-col gap-3 border-t border-[#e0dfdc] pt-5 text-sm text-[#434343] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
            <a
              href="https://www.linkedin.com/in/william-kisob-079993451"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-medium hover:text-[#0a66c2] hover:underline"
            >
              <Linkedin className="h-4 w-4 text-[#0a66c2]" />
              LinkedIn
            </a>
            <a href="mailto:William.techlogic@gmail.com" className="inline-flex items-center gap-2 hover:text-[#0a66c2] hover:underline">
              <Mail className="h-4 w-4 text-[#0a66c2]" />
              William.techlogic@gmail.com
            </a>
            <a href="tel:+14435304763" className="inline-flex items-center gap-2 hover:text-[#0a66c2] hover:underline">
              <Phone className="h-4 w-4 text-[#0a66c2]" />
              +1 (443) 530-4763
            </a>
          </div>
        </div>

        <div className="w-full max-w-sm" data-aos="fade-up" data-aos-duration="700" data-aos-delay="80">
          <div className="overflow-hidden rounded-xl border border-[#e0dfdc] bg-white shadow-sm">
            <img
              src="/photo.jpg"
              alt="William Mokom Kisob Jr."
              className="aspect-[4/5] w-full object-cover object-[center_18%]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(Home);
