// src/components/Hero.tsx
import { useRef } from "react";
import { ArrowRight, Code2, Database, Globe, Sparkles, ChevronRight, Star, Cpu, Zap } from "lucide-react";

interface HeroProps {
  onScrollTo: (id: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onScrollTo }) => {
  const floatingRef = useRef<HTMLDivElement>(null);

  // Technologies compactes
  const techCategories = [
    { name: "Frontend", icon: Globe, techs: ["React", "React Native", "Vue.js", "Next.js"] },
    { name: "Backend", icon: Code2, techs: ["Laravel", "Spring Boot", "Node.js", "Python"] },
    { name: "Database", icon: Database, techs: ["PostgreSQL", "MySQL", "MongoDB",] },
  ];

  const stats = [
    { value: "4+", label: "Années", icon: Star },
    { value: "6+", label: "Projets", icon: Sparkles },
    { value: "100%", label: "Satisfaction", icon: ChevronRight },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden"
      style={{ minHeight: "100vh", height: "100vh" }}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-20" />
        <div className="absolute top-1/3 -left-1/4 w-80 h-80 bg-emerald-500/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/3 -right-1/4 w-80 h-80 bg-teal-500/20 rounded-full blur-[100px] animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Colonne gauche - Texte */}
          <div className="space-y-6 animate-fadeInUp">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 backdrop-blur-sm w-fit">
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-xs font-medium text-emerald-400">
                Développeur Fullstack Senior
              </span>
            </div>

            {/* Titre principal */}
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              <span className="bg-gradient-to-r from-slate-100 via-slate-200 to-slate-300 bg-clip-text text-transparent">
                Création de
              </span>
              <br />
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent relative inline-block">
                sites & applications
              </span>
              <br />
              <span className="bg-gradient-to-r from-slate-100 via-slate-200 to-slate-300 bg-clip-text text-transparent">
                modernes.
              </span>
            </h1>

            {/* Description */}
            <p className="text-base text-slate-300 max-w-xl leading-relaxed">
              Développeur fullstack freelance basé à Antsirabe, spécialisé dans la création
              d'expériences digitales innovantes avec React, Laravel et React Native.
            </p>

            {/* Stats compactes */}
            <div className="flex flex-wrap gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                    <stat.icon className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-slate-400">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Boutons d'action */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onScrollTo("projects")}
                className="group relative px-6 py-2.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-semibold text-sm overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/50 hover:scale-105"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Voir mes projets
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              
              <button
                onClick={() => onScrollTo("contact")}
                className="px-6 py-2.5 rounded-full border-2 border-slate-600 text-slate-300 font-semibold text-sm hover:border-emerald-400 hover:text-emerald-400 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300 hover:scale-105"
              >
                Me contacter
              </button>
            </div>
          </div>

          {/* Colonne droite - Stack Technique Compacte */}
          <div ref={floatingRef} className="relative animate-fadeInRight">
            <div className="relative bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-xl rounded-xl border border-slate-700/50 shadow-2xl overflow-hidden">
              {/* En-tête */}
              <div className="relative px-5 py-3 border-b border-slate-700/50 bg-gradient-to-r from-emerald-500/10 to-transparent">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-emerald-400" />
                      Stack Technique
                    </h3>
                  </div>
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse delay-300" />
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse delay-700" />
                  </div>
                </div>
              </div>

              {/* Contenu compact */}
              <div className="p-5 space-y-4">
                {/* Technologies principales */}
                <div className="grid grid-cols-3 gap-3">
                  {techCategories.map((category, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex items-center gap-1.5">
                        <category.icon className="w-3 h-3 text-emerald-400" />
                        <span className="text-xs font-semibold text-white">
                          {category.name}
                        </span>
                      </div>
                      <div className="space-y-1">
                        {category.techs.map((tech, techIdx) => (
                          <div key={techIdx} className="text-xs text-slate-300">
                            {tech}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Barres de compétences */}
                <div className="space-y-2 pt-2 border-t border-slate-700/50">
                  <p className="text-xs text-slate-400">Niveaux de maîtrise</p>
                  <div className="space-y-2">
                    {[
                      { name: "React", level: 95, color: "from-emerald-500 to-teal-500" },
                      { name: "Laravel", level: 92, color: "from-blue-500 to-cyan-500" },
                      { name: "React Native", level: 90, color: "from-emerald-500 to-teal-500" },
                    ].map((skill, idx) => (
                      <div key={idx}>
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="text-xs text-slate-300">{skill.name}</span>
                          <span className="text-xs text-emerald-400 font-mono">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="relative h-1.5 bg-slate-700 rounded-full overflow-hidden">
                          <div
                            className={`absolute left-0 top-0 h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000`}
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies additionnelles */}
                <div className="pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {["TypeScript", "Git"].map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 text-xs rounded-full bg-slate-800/50 text-slate-300 border border-slate-700/50 hover:border-emerald-500/50 hover:text-emerald-400 transition-all duration-300 cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Effet de brillance */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-emerald-500/5 to-transparent" />
            </div>

            {/* Éléments décoratifs légers */}
            <div className="absolute -top-3 -right-3 w-20 h-20 bg-emerald-500/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-3 -left-3 w-24 h-24 bg-teal-500/20 rounded-full blur-2xl" />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        
        .animate-fadeInRight {
          animation: fadeInRight 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Hero;