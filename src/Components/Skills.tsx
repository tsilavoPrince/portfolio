// src/components/Skills.tsx
import { useRef, useEffect, useState } from "react";
import { 
  Code2, 
  Server, 
  Database, 
  Wrench, 
  Sparkles,
  Star,
  TrendingUp,
  Award
} from "lucide-react";

const Skills: React.FC = () => {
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

  const skillCategories = [
    {
      title: "Front-end",
      icon: Code2,
      items: [
        { name: "React", level: 95 },
        { name: "React Native", level: 90 },
        { name: "Vue.js", level: 85 },
        { name: "Next.js", level: 80 },
        { name: "TypeScript", level: 85 },
        { name: "TailwindCSS", level: 90 },
      ]
    },
    {
      title: "Back-end",
      icon: Server,
      items: [
        { name: "Laravel", level: 92 },
        { name: "Spring Boot", level: 85 },
        { name: "Node.js", level: 88 },
        { name: "Python/Django", level: 82 },
        { name: "REST API", level: 95 },
      ]
    },
    {
      title: "Base de données",
      icon: Database,
      items: [
        { name: "PostgreSQL", level: 90 },
        { name: "MySQL", level: 88 },
        { name: "MongoDB", level: 85 },
        { name: "Prisma", level: 85 },
      ]
    },
    {
      title: "Outils & DevOps",
      icon: Wrench,
      items: [
        { name: "Git/GitHub", level: 95 },
        { name: "Vercel", level: 90 },
        { name: "Postman", level: 92 },
  
      ]
    }
  ];

  const achievements = [
    { value: "6+", label: "Projets complétés", icon: Sparkles },
    { value: "100%", label: "Satisfaction client", icon: Star },
    { value: "40%", label: "Performance améliorée", icon: TrendingUp },

  ];

  return (
    <section
      id="skills"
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
            <Code2 className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-medium text-emerald-400">
              Mes compétences
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-3">
            <span className="bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">
              Expertise
            </span>
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent ml-2">
              technique
            </span>
          </h2>
          
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 mx-auto rounded-full" />
          
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Technologies et outils que j'utilise au quotidien pour créer des applications performantes
          </p>
        </div>

        {/* Statistiques de compétences */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          {achievements.map((achievement, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm border border-slate-700/50 p-4 text-center hover:border-emerald-500/50 transition-all duration-300 hover:scale-105"
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 to-teal-500/0 group-hover:from-emerald-500/10 group-hover:to-teal-500/10 transition-all duration-500" />
              <achievement.icon className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white mb-1">{achievement.value}</div>
              <div className="text-xs text-slate-400">{achievement.label}</div>
            </div>
          ))}
        </div>

        {/* Grille des compétences */}
        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, catIdx) => (
            <div
              key={category.title}
              className={`transform transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${catIdx * 150}ms` }}
            >
              <div className="h-full rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm border border-slate-700/50 p-6 hover:border-emerald-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/10">
                {/* En-tête de catégorie */}
                <div className="flex items-center gap-3 mb-5 pb-3 border-b border-slate-700/50">
                  <div className="p-2 rounded-lg bg-emerald-500/10">
                    <category.icon className="w-5 h-5 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                </div>

                {/* Liste des compétences */}
                <div className="space-y-4">
                  {category.items.map((skill, skillIdx) => (
                    <div
                      key={skill.name}
                      className="group"
                      style={{ transitionDelay: `${skillIdx * 50}ms` }}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-slate-300 group-hover:text-emerald-400 transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-xs text-emerald-400 font-mono">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="relative h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className={`absolute left-0 top-0 h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-1000 ease-out group-hover:opacity-80`}
                          style={{ 
                            width: isVisible ? `${skill.level}%` : "0%",
                            transitionDelay: `${skillIdx * 50}ms`
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Technologies additionnelles */}
        <div className={`mt-8 text-center transition-all duration-700 delay-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <div className="inline-flex flex-wrap justify-center gap-2">
            {["Git", "GitHub Actions", "Vite", "ESLint", "Prettier"].map((tool) => (
              <span
                key={tool}
                className="px-3 py-1.5 text-sm rounded-full bg-slate-800/50 text-slate-300 border border-slate-700/50 hover:border-emerald-500/50 hover:text-emerald-400 transition-all duration-300"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;