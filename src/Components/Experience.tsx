// src/components/Experience.tsx
import { useRef, useEffect, useState } from "react";
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  Code2, 
  Rocket,
  Users,
  Award,
  TrendingUp,
  CheckCircle2
} from "lucide-react";

const Experience: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Détection de la visibilité pour déclencher les animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const experiences = [
    {
      id: 1,
      title: "Développeur Fullstack",
      company: "Freelance",
      location: "Antsirabe, Madagascar",
      period: "01/2024 – Présent",
      description: "Développement de sites web et applications mobiles pour divers clients. Gestion complète du cycle de développement : conception, frontend, backend, API et déploiement.",
      achievements: [
        "Développement de 4 projets complets avec React, Laravel et React Native",
        "Création d'API RESTful optimisées",
        "Optimisation des performances(+40% de vitesse)"
      ],
      technologies: ["React", "Laravel", "React Native", "Node.js", "PostgreSQL"]
    },
    {
      id: 2,
      title: "Stagiaire Développeur",
      company: "ARIA Madagascar",
      location: "Antsirabe, Madagascar",
      period: "12/2025 – 01/2026",
      description: "Stage au sein d'une agence digitale spécialisée dans la création de sites web et applications sur mesure.",
      achievements: [
        "Participation à la refonte de 3 sites web clients",
        "Développement de composants réutilisables avec React",
        "Intégration de maquettes Figma en code HTML/CSS",
        "Collaboration en équipe avec Git"
      ],
      technologies: ["React", "TailwindCSS", "Git", "JavaScript"]
    },
    {
      id: 3,
      title: "Projets Académiques",
      company: "Université de Vakinankaratra",
      location: "Antsirabe, Madagascar",
      period: "2022 – 2025",
      description: "Réalisation de projets académiques en équipe dans le cadre de la licence et du master en génie logiciel.",
      achievements: [
        "Application de gestion de bibliothèque avec Laravel",
        "Plateforme e-learning avec React et Node.js",
        "Application mobile de gestion de tâches avec React Native",
        "Système de recommandation avec Python et MongoDB"
      ],
      technologies: ["Laravel", "React", "React Native", "Python", "MongoDB"]
    }
  ];

  const stats = [
    { value: "3+", label: "Années d'expérience", icon: Briefcase },
    { value: "6+", label: "Projets réalisés", icon: Code2 },
    { value: "100%", label: "Clients satisfaits", icon: Users },
    { value: "40%", label: "Performance améliorée", icon: TrendingUp },
  ];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-20 overflow-hidden"
    >
      {/* Background décoratif */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* En-tête */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 backdrop-blur-sm mb-4">
            <Briefcase className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-medium text-emerald-400">
              Parcours professionnel
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-3">
            <span className="bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">
              Expériences
            </span>
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent ml-2">
              professionnelles
            </span>
          </h2>
          
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 mx-auto rounded-full" />
          
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Mon parcours dans le développement web et mobile
          </p>
        </div>

        {/* Statistiques */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm border border-slate-700/50 p-4 text-center hover:border-emerald-500/50 transition-all duration-300 hover:scale-105"
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 to-teal-500/0 group-hover:from-emerald-500/10 group-hover:to-teal-500/10 transition-all duration-500" />
              <stat.icon className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-xs text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Timeline des expériences */}
        <div className="relative">
          {/* Ligne verticale */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-emerald-500/50 via-emerald-400/30 to-transparent" />
          
          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <div
                key={exp.id}
                className={`relative transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${idx * 200}ms` }}
              >
                <div className={`flex flex-col md:flex-row gap-6 ${
                  idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}>
                  {/* Point de timeline */}
                  <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/50 z-10" />
                  
                  {/* Contenu */}
                  <div className="md:w-1/2 pl-8 md:pl-0">
                    <div className={`${idx % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                      <div className="group relative rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm border border-slate-700/50 p-6 hover:border-emerald-500/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-emerald-500/10">
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/0 to-teal-500/0 group-hover:from-emerald-500/5 group-hover:to-teal-500/5 transition-all duration-500" />
                        
                        <div className="relative z-10">
                          {/* En-tête */}
                          <div className="flex flex-wrap items-start justify-between mb-3 gap-2">
                            <div>
                              <h3 className="text-xl font-semibold text-white mb-1">
                                {exp.title}
                              </h3>
                              <div className="flex items-center gap-2 text-sm text-emerald-400">
                                <Briefcase className="w-3.5 h-3.5" />
                                <span>{exp.company}</span>
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-1">
                              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                                <Calendar className="w-3.5 h-3.5" />
                                <span>{exp.period}</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                                <MapPin className="w-3.5 h-3.5" />
                                <span>{exp.location}</span>
                              </div>
                            </div>
                          </div>

                          {/* Description */}
                          <p className="text-sm text-slate-300 leading-relaxed mb-4">
                            {exp.description}
                          </p>

                          {/* Réalisations */}
                          <div className="mb-4">
                            <h4 className="text-xs font-semibold text-emerald-400 mb-2 flex items-center gap-1.5">
                              <Award className="w-3.5 h-3.5" />
                              Réalisations clés
                            </h4>
                            <ul className="space-y-1.5">
                              {exp.achievements.map((achievement, aIdx) => (
                                <li key={aIdx} className="flex items-start gap-2 text-xs text-slate-400">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                                  <span>{achievement}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Technologies */}
                          <div className="flex flex-wrap gap-1.5">
                            {exp.technologies.map((tech, tIdx) => (
                              <span
                                key={tIdx}
                                className="px-2 py-0.5 text-xs rounded-full bg-slate-800/50 text-slate-300 border border-slate-700/50 hover:border-emerald-500/50 hover:text-emerald-400 transition-all duration-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Espace vide pour l'alternance */}
                  <div className="hidden md:block md:w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className={`mt-12 text-center transition-all duration-700 delay-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <a
            href="/cv.pdf"
            download
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/30 hover:border-emerald-500/60 transition-all duration-300 hover:scale-105 group"
          >
            <span className="text-emerald-400 font-medium text-sm">Télécharger mon CV</span>
            <Rocket className="w-4 h-4 text-emerald-400 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Experience;