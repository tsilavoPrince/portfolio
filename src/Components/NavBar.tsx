// src/components/Navbar.tsx
import { useRef, useState, useEffect, useCallback, useMemo } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Menu, X, Home, User, Code, Briefcase, FolderKanban, Mail } from "lucide-react";
import { debounce } from "lodash";

interface NavbarProps {
  onScrollTo: (id: string) => void;
}

// Configuration centralisée
const NAV_CONFIG = {
  sections: [
    { id: "hero", label: "Accueil", icon: Home },
    { id: "about", label: "À propos", icon: User },
    { id: "skills", label: "Compétences", icon: Code },
    { id: "experience", label: "Expérience", icon: Briefcase },
    { id: "projects", label: "Projets", icon: FolderKanban },
    { id: "contact", label: "Contact", icon: Mail },
  ],
  desktopButtonStyles: {
    projects: "h-full px-6 py-2.5 rounded-xl border-2 border-emerald-500/30 text-emerald-400 font-semibold text-sm bg-emerald-500/5 hover:border-emerald-400 hover:bg-emerald-500/10 hover:text-emerald-300 shadow-lg shadow-emerald-500/20 hover:shadow-xl hover:shadow-emerald-500/40 transition-all duration-300 hover:scale-[1.02]",
    contact: "h-full px-8 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-sm shadow-xl shadow-emerald-500/40 hover:from-emerald-600 hover:to-teal-600 hover:shadow-2xl hover:shadow-emerald-500/60 transition-all duration-300 hover:scale-105"
  },
  mobileButtonStyle: "w-full py-5 px-8 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-lg shadow-2xl shadow-emerald-500/50 hover:from-emerald-600 hover:to-teal-600 hover:shadow-3xl hover:shadow-emerald-500/70 hover:scale-[1.02] transition-all duration-300"
} as const;

const Navbar: React.FC<NavbarProps> = ({ onScrollTo }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const [animationsStarted, setAnimationsStarted] = useState(false);

  // Mémoization des IDs des sections
  const sectionIds = useMemo(() => NAV_CONFIG.sections.map(s => s.id), []);

  // Détection de défilement pour effet de transparence
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    const debouncedScroll = debounce(handleScroll, 10);
    window.addEventListener("scroll", debouncedScroll);
    handleScroll();
    
    return () => {
      window.removeEventListener("scroll", debouncedScroll);
      debouncedScroll.cancel();
    };
  }, []);

  // Détection de la section active
  useEffect(() => {
    const handleActiveSection = () => {
      const scrollPos = window.scrollY + 100;
      
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(id);
          break;
        }
      }
    };

    const debouncedActiveSection = debounce(handleActiveSection, 50);
    window.addEventListener("scroll", debouncedActiveSection);
    handleActiveSection();
    
    return () => {
      window.removeEventListener("scroll", debouncedActiveSection);
      debouncedActiveSection.cancel();
    };
  }, [sectionIds]);

  // Animation GSAP - Déclenchée après le montage
  useEffect(() => {
    // Démarrer les animations après un court délai
    const timer = setTimeout(() => {
      setAnimationsStarted(true);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  useGSAP(() => {
    if (!navRef.current || !animationsStarted) return;

    // Animation des éléments de navigation
    const navItems = document.querySelectorAll(".nav-item");
    const navButtons = document.querySelectorAll(".nav-button");

    if (navItems.length > 0) {
      gsap.fromTo(navItems,
        {
          y: -20,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: "power3.out",
          overwrite: true
        }
      );
    }

    if (navButtons.length > 0) {
      gsap.fromTo(navButtons,
        {
          scale: 0.9,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 0.4,
          stagger: 0.08,
          ease: "backOut",
          overwrite: true
        }
      );
    }
  }, { dependencies: [animationsStarted], scope: navRef });

  // Animation du menu mobile
  useGSAP(() => {
    if (!mobileMenuRef.current) return;

    if (isOpen) {
      gsap.set(mobileMenuRef.current, { display: "block" });
      gsap.fromTo(mobileMenuRef.current,
        { height: 0, opacity: 0 },
        {
          height: "auto",
          opacity: 1,
          duration: 0.4,
          ease: "power2.out",
          onComplete: () => {
            gsap.fromTo(".mobile-nav-item",
              { y: 20, opacity: 0 },
              { y: 0, opacity: 1, stagger: 0.05, duration: 0.3 }
            );
          }
        }
      );
    } else {
      gsap.to(mobileMenuRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(mobileMenuRef.current, { display: "none" });
        }
      });
    }
  }, { dependencies: [isOpen] });

  // Fermer le menu mobile lors du redimensionnement
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Fermer le menu mobile avec ESC
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  const handleNavClick = useCallback((id: string) => {
    onScrollTo(id);
    setIsOpen(false);
  }, [onScrollTo]);

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-slate-950/95 backdrop-blur-xl border-b border-slate-800/50 shadow-2xl shadow-emerald-500/10 py-2" 
          : "bg-slate-950/80 backdrop-blur-lg border-b border-slate-800/30 py-3"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNavClick("hero")}
          className="group relative focus:outline-none focus:ring-2 focus:ring-emerald-500/50 rounded-lg z-10 flex-shrink-0"
          aria-label="Retour à l'accueil"
        >
          <span className="text-sm md:text-xl font-black tracking-tight bg-gradient-to-r from-slate-100 via-slate-200 to-emerald-400 bg-clip-text text-transparent transition-all duration-300 group-hover:scale-105 whitespace-nowrap">
            <span className="hidden sm:inline">MAHERIARILALA TSILAVO PRINCE</span>
            <span className="sm:hidden">MAHERIARILALA TSILAVO PRINCE</span>
          </span>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-teal-400 transition-all duration-300 group-hover:w-full" />
        </button>

        {/* Menu Desktop */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_CONFIG.sections.map(({ id, label, icon: Icon }) => {
            const isActive = activeSection === id;
            return (
              <li key={id}>
                <button
                  onClick={() => handleNavClick(id)}
                  className={`nav-item relative cursor-pointer py-2 px-3 uppercase tracking-wider text-xs font-medium transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-emerald-500/50 rounded-lg flex items-center gap-1.5 ${
                    isActive
                      ? "text-emerald-400 shadow-md shadow-emerald-400/30"
                      : "text-slate-300 hover:text-emerald-400 hover:shadow-md hover:shadow-emerald-400/20"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                  style={{ opacity: 1, visibility: "visible" }}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="relative z-10">{label}</span>
                  
                  {/* Indicateur actif */}
                  {isActive && (
                    <>
                      <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-2 h-2 bg-emerald-400 rounded-full shadow-lg shadow-emerald-400/50" />
                      <span className="absolute inset-0 rounded-lg bg-emerald-500/10" />
                    </>
                  )}
                  
                  {/* Effet de survol */}
                  <span className="absolute inset-0 rounded-lg bg-emerald-500/0 group-hover:bg-emerald-500/10 transition-all duration-300" />
                </button>
              </li>
            );
          })}
        </ul>

        {/* Bouton Menu Mobile */}
        <button
          className="lg:hidden flex items-center justify-center gap-2 h-10 px-3 rounded-xl hover:bg-slate-800/50 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 group z-10"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <X className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
          ) : (
            <Menu className="w-5 h-5 text-slate-300 group-hover:text-emerald-400 transition-colors" />
          )}
          <span className="sr-only">{isOpen ? "Fermer" : "Menu"}</span>
        </button>
      </nav>

      {/* Menu Mobile */}
      <div
        ref={mobileMenuRef}
        className="lg:hidden overflow-hidden bg-slate-950/98 backdrop-blur-2xl border-t border-slate-800/50 shadow-2xl shadow-emerald-500/10"
        style={{ display: "none" }}
      >
        <div className="px-4 py-4 space-y-2">
          {NAV_CONFIG.sections.map(({ id, label, icon: Icon }) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                onClick={() => handleNavClick(id)}
                className={`mobile-nav-item w-full py-3 px-4 rounded-xl text-left font-semibold text-base transition-all duration-400 flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-emerald-500/50 ${
                  isActive
                    ? "bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-300 border border-emerald-400/40 shadow-lg shadow-emerald-400/30"
                    : "text-slate-300 hover:bg-slate-800/50 hover:text-emerald-300 hover:shadow-lg hover:shadow-emerald-400/20"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon className={`w-4 h-4 transition-colors ${
                  isActive ? "text-emerald-400" : "text-slate-400 group-hover:text-emerald-400"
                }`} />
                <span className="flex-1">{label}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                )}
              </button>
            );
          })}
          
          {/* Bouton Contact Mobile */}
          <button
            onClick={() => handleNavClick("contact")}
            className={`mobile-nav-item w-full ${NAV_CONFIG.mobileButtonStyle} focus:outline-none focus:ring-2 focus:ring-emerald-500/50`}
            aria-label="Me contacter"
          >
            Me Contacter
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;