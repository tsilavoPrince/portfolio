// src/components/About.tsx
import { useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  User, 
  GraduationCap, 
  Briefcase, 
  Code2, 
  Rocket, 
  Heart, 
  Coffee,
  Award,
  Users,
  Zap,
  Target,
  Sparkles,
  Calendar
} from "lucide-react";

// Enregistrer ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const aboutRef = useRef<HTMLElement>(null);

  // Animation GSAP corrigée
  useGSAP(() => {
    if (!aboutRef.current) return;

    // Réinitialiser les styles des éléments
    gsap.set([".about-title", ".about-subtitle", ".about-text", ".about-card"], {
      opacity: 0,
      y: 30
    });

    // Timeline avec ScrollTrigger
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: aboutRef.current,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
        invalidateOnRefresh: true
      },
      defaults: { ease: "power3.out", duration: 0.6 }
    });

    tl.to(".about-title", {
      opacity: 1,
      y: 0,
      duration: 0.6
    })
    .to(".about-subtitle", {
      opacity: 1,
      y: 0,
      duration: 0.6
    }, "-=0.3")
    .to(".about-text", {
      opacity: 1,
      y: 0,
      duration: 0.6
    }, "-=0.4")
    .to(".about-card", {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.5,
      stagger: 0.08,
      ease: "backOut"
    }, "-=0.3");

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger === aboutRef.current) {
          trigger.kill();
        }
      });
    };
  }, { scope: aboutRef });

  const stats = [
    { value: "2024", label: "Début freelance", icon: Briefcase },
    { value: "6+", label: "Projets réalisés", icon: Code2 },
    { value: "100%", label: "Clients satisfaits", icon: Users },
    { value: "2025-2026", label: "Master 1 Génie Logiciel", icon: GraduationCap },
  ];

  const qualities = [
    { name: "Passionné", icon: Heart, color: "from-red-500 to-pink-500" },
    { name: "Innovant", icon: Rocket, color: "from-blue-500 to-cyan-500" },
    { name: "Dévoué", icon: Target, color: "from-purple-500 to-pink-500" },
    { name: "Créatif", icon: Sparkles, color: "from-amber-500 to-orange-500" },
  ];

  const expertise = [
    "Développement Fullstack",
    "Architecture Logicielle",
    "UI/UX Design",
    "API Development",
    "Base de données",
    "Cloud & DevOps",
  ];

  const formations = [
    {
      title: "Master 1 en Génie Logiciel",
      period: "2025 - 2026",
      school: "Université de Vakinankaratra",
      description: "Spécialisation en conception avancée et développement de logiciels complexes"
    },
    {
      title: "Licence en Génie Logiciel",
      period: "2021 - 2025",
      school: "Université de Vakinankaratra",
      description: "Formation complète en développement logiciel - Diplômé en 2025"
    },
    {
      title: "Développement Fullstack",
      period: "2020 - Présent",
      school: "Auto-didacte & Formations en ligne",
      description: "React, Laravel, React Native, Spring Boot, TypeScript"
    }
  ];

  return (
    <section
      id="about"
      ref={aboutRef}
      className="relative py-16 overflow-hidden"
    >
      {/* Background décoratif */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* En-tête */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 backdrop-blur-sm mb-3">
            <User className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-medium text-emerald-400">
              Mon parcours
            </span>
          </div>
          
          <h2 className="about-title text-4xl md:text-5xl font-bold mb-2">
            <span className="bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">
              À propos de
            </span>
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent ml-2">
              moi
            </span>
          </h2>
          
          <div className="about-subtitle w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Colonne gauche - Informations principales */}
          <div className="space-y-5">
            {/* Texte principal */}
            <div className="about-text space-y-4">
              <p className="text-xl text-slate-300 leading-relaxed">
                Bonjour ! Je suis <span className="text-emerald-400 font-semibold">Maheriarilala Tsilavo Prince</span>, 
                développeur fullstack freelance et étudiant en <span className="text-emerald-400 font-semibold">Master 1 Génie Logiciel</span> 
                (promotion 2025-2026) à l'Université de Vakinankaratra.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                Après avoir obtenu ma <span className="text-emerald-400 font-semibold">licence en génie logiciel en 2025</span>, 
                je poursuis actuellement mon master pour approfondir mes compétences en architecture logicielle 
                et développement avancé. Parallèlement, je développe des applications web et mobiles en tant que 
                freelance depuis 2024.
              </p>
              <p className="text-base text-slate-300 leading-relaxed">
                Passionné par les nouvelles technologies depuis 2020, je maîtrise l'ensemble du cycle de 
                développement : de la conception d'architectures robustes à la création d'interfaces 
                utilisateur modernes et intuitives. Mon objectif ? Créer des solutions performantes, 
                évolutives et parfaitement adaptées aux besoins de mes clients.
              </p>
            </div>

            {/* Qualités personnelles */}
            <div className="flex flex-wrap gap-2">
              {qualities.map((quality, idx) => (
                <div
                  key={idx}
                  className="group relative overflow-hidden rounded-full"
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${quality.color} opacity-0 group-hover:opacity-20 transition-opacity`} />
                  <div className="relative px-3 py-1.5 rounded-full bg-slate-800/50 border border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300">
                    <div className="flex items-center gap-1.5">
                      <quality.icon className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-sm text-slate-300">{quality.name}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/30 hover:border-emerald-500/60 transition-all duration-300 hover:scale-105"
            >
              <span className="text-emerald-400 font-medium text-sm">Travaillons ensemble</span>
              <Rocket className="w-3.5 h-3.5 text-emerald-400 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Colonne droite - Statistiques et expertise */}
          <div className="space-y-4">
            {/* Cartes de statistiques */}
            <div className="grid grid-cols-2 gap-3">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="about-card group relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm border border-slate-700/50 p-3 hover:border-emerald-500/50 transition-all duration-300 hover:scale-105"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 to-teal-500/0 group-hover:from-emerald-500/10 group-hover:to-teal-500/10 transition-all duration-500" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-1.5">
                      <stat.icon className="w-5 h-5 text-emerald-400" />
                      <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center">
                        <div className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-white mb-0.5">{stat.value}</div>
                    <div className="text-xs text-slate-400">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Expertise */}
            <div className="about-card rounded-xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm border border-slate-700/50 p-4">
              <div className="flex items-center gap-2 mb-3">
                <Award className="w-4 h-4 text-emerald-400" />
                <h3 className="text-white font-semibold text-sm">Domaines d'expertise</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {expertise.map((skill, idx) => (
                  <span
                    key={idx}
                    className="group relative px-2.5 py-1 rounded-lg bg-slate-800/50 border border-slate-700/50 text-xs text-slate-300 hover:border-emerald-500/50 hover:text-emerald-400 transition-all duration-300 cursor-default"
                  >
                    <span className="relative z-10">{skill}</span>
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-emerald-500/0 to-teal-500/0 group-hover:from-emerald-500/10 group-hover:to-teal-500/10 transition-all duration-300" />
                  </span>
                ))}
              </div>
            </div>

            {/* Formation */}
            <div className="about-card rounded-xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm border border-slate-700/50 p-4">
              <div className="flex items-center gap-2 mb-3">
                <GraduationCap className="w-4 h-4 text-emerald-400" />
                <h3 className="text-white font-semibold text-sm">Parcours académique</h3>
              </div>
              <div className="space-y-3">
                {formations.map((formation, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 mt-1.5 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/50" />
                    <div>
                      <p className="text-white text-sm font-medium">{formation.title}</p>
                      <p className="text-xs text-emerald-400">{formation.period}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{formation.school}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{formation.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;