import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("Home");
    const { t } = useLanguage();
    
    const navItems = [
        { href: "#Home", label: t("home") },
        { href: "#About", label: t("about") },
        { href: "#Portofolio", label: t("portfolio") },
        { href: "#Contact", label: t("contact") },
    ];
    
    const scrollToAppointment = (e) => {
        e.preventDefault();
        const section = document.querySelector("#Appointment");
        if (section) {
            const top = section.offsetTop - 100;
            window.scrollTo({
                top: top,
                behavior: "smooth"
            });
        }
        setIsOpen(false);
    };

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
            const sections = navItems.map(item => {
                const section = document.querySelector(item.href);
                if (section) {
                    return {
                        id: item.href.replace("#", ""),
                        offset: section.offsetTop - 550,
                        height: section.offsetHeight
                    };
                }
                return null;
            }).filter(Boolean);

            const currentPosition = window.scrollY;
            const active = sections.find(section => 
                currentPosition >= section.offset && 
                currentPosition < section.offset + section.height
            );

            if (active) {
                setActiveSection(active.id);
            }
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    const scrollToSection = (e, href) => {
        e.preventDefault();
        const section = document.querySelector(href);
        if (section) {
            const top = section.offsetTop - 100;
            window.scrollTo({
                top: top,
                behavior: "smooth"
            });
        }
        setIsOpen(false);
    };

    return (
        <nav
            className={`fixed w-full top-0 z-50 border-b border-[#e0dfdc] bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
                scrolled ? "shadow-sm" : ""
            }`}
        >
            <div className="mx-auto px-[5%] lg:px-[10%]">
                <div className="flex items-center justify-between h-16">
                    <a
                        href="#Home"
                        onClick={(e) => scrollToSection(e, "#Home")}
                        className="font-serif text-lg tracking-tight text-[#191919]"
                    >
                        William Kisob
                    </a>

                    <div className="hidden md:block">
                        <div className="ml-8 flex items-center space-x-7">
                            {navItems.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    onClick={(e) => scrollToSection(e, item.href)}
                                    className={`text-sm font-medium transition-colors ${
                                        activeSection === item.href.substring(1)
                                            ? "text-[#191919]"
                                            : "text-[#666666] hover:text-[#0a66c2]"
                                    }`}
                                >
                                    {item.label}
                                </a>
                            ))}
                            <a
                                href="#Appointment"
                                onClick={scrollToAppointment}
                                className="rounded-full bg-[#0a66c2] px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-[#004182]"
                            >
                                {t("bookAppointment")}
                            </a>
                        </div>
                    </div>
        
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="relative p-2 text-[#666666] hover:text-[#191919]"
                        >
                            {isOpen ? (
                                <X className="w-6 h-6" />
                            ) : (
                                <Menu className="w-6 h-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>
        
            <div
                className={`md:hidden bg-white transition-all duration-300 ease-in-out ${
                    isOpen
                        ? "max-h-screen opacity-100"
                        : "max-h-0 opacity-0 overflow-hidden"
                }`}
            >
                <div className="px-4 py-6 space-y-2">
                    {navItems.map((item, index) => (
                        <a
                            key={item.label}
                            href={item.href}
                            onClick={(e) => scrollToSection(e, item.href)}
                            className={`block px-4 py-3 text-base font-medium ${
                                activeSection === item.href.substring(1)
                                    ? "text-[#191919]"
                                    : "text-[#666666]"
                            }`}
                            style={{
                                transitionDelay: `${index * 100}ms`,
                                transform: isOpen ? "translateX(0)" : "translateX(50px)",
                                opacity: isOpen ? 1 : 0,
                            }}
                        >
                            {item.label}
                        </a>
                    ))}
                    <a
                        href="#Appointment"
                        onClick={scrollToAppointment}
                        className="block px-4 py-3 text-center text-base font-semibold text-white bg-[#0a66c2] rounded-full"
                        style={{
                            transitionDelay: `${navItems.length * 100}ms`,
                            transform: isOpen ? "translateX(0)" : "translateX(50px)",
                            opacity: isOpen ? 1 : 0,
                        }}
                    >
                        {t("bookAppointment")}
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
