// src/components/Projects.tsx
import { useRef, useEffect, useState } from "react";
import { 
  Github, 
  ExternalLink, 
  Code2, 
  Star, 
  GitFork,
  Rocket,
  Layers,
  Smartphone,
  Globe,
  Database,
  Cpu,
  Sparkles
} from "lucide-react";

const Projects: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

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

  const projects = [
    {
      id: 1,
      title: "E-commerce Platform",
      description: "Plateforme de e-commerce complète avec gestion des produits, panier, paiement et dashboard admin.",
      technologies: ["React", "Laravel", "MySQL", "TailwindCSS"],
      features: ["Paiement Stripe", "Dashboard admin", "Recherche avancée", "Filtres dynamiques"],
      category: "Fullstack",
      icon: Globe,
      image: "/projects/ecommerce.jpg",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      stats: { stars: 45, forks: 12 },
      year: "2024"
    },
    {
      id: 2,
      title: "Application Mobile",
      description: "Application mobile de gestion de tâches avec synchronisation cloud et notifications push.",
      technologies: ["React Native", "Node.js", "MongoDB", "Firebase"],
      features: ["Synchronisation cloud", "Notifications push", "Mode hors ligne", "Authentification"],
      category: "Mobile",
      icon: Smartphone,
      image: "/projects/mobile.jpg",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      stats: { stars: 32, forks: 8 },
      year: "2024"
    },
    {
      id: 3,
      title: "Dashboard Analytics",
      description: "Dashboard interactif pour visualisation de données avec graphiques en temps réel.",
      technologies: ["Vue.js", "D3.js", "Express", "PostgreSQL"],
      features: ["Graphiques dynamiques", "Export CSV", "Filtres temps réel", "Rapports PDF"],
      category: "Frontend",
      icon: Layers,
      image: "/projects/dashboard.jpg",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      stats: { stars: 28, forks: 7 },
      year: "2023"
    },
    {
      id: 4,
      title: "API RESTful",
      description: "API REST complète avec documentation Swagger et authentification JWT.",
      technologies: ["Laravel", "JWT", "Swagger", "PostgreSQL"],
      features: ["Authentification", "Rate limiting", "Documentation auto", "Tests unitaires"],
      category: "Backend",
      icon: Database,
      image: "/projects/api.jpg",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      stats: { stars: 56, forks: 15 },
      year: "2024"
    },
    {
      id: 5,
      title: "Portfolio 3D",
      description: "Portfolio interactif avec animations 3D et effets visuels modernes.",
      technologies: ["React", "Three.js", "GSAP", "TailwindCSS"],
      features: ["Animations 3D", "Effets visuels", "Responsive", "Performance optimisée"],
      category: "Frontend",
      icon: Cpu,
      image: "/projects/portfolio.jpg",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      stats: { stars: 67, forks: 19 },
      year: "2024"
    },
    {
      id: 6,
      title: "SaaS Platform",
      description: "Plateforme SaaS avec abonnements, gestion d'utilisateurs et tableau de bord.",
      technologies: ["Next.js", "Prisma", "PostgreSQL", "TailwindCSS"],
      features: ["Abonnements Stripe", "Gestion utilisateurs", "Dashboard analytique", "Email automatisé"],
      category: "Fullstack",
      icon: Rocket,
      image: "/projects/saas.jpg",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
      stats: { stars: 89, forks: 23 },
      year: "2024"
    }
  ];

  const categories = ["Tous", "Fullstack", "Frontend", "Backend", "Mobile"];
  const [activeCategory, setActiveCategory] = useState("Tous");

  const filteredProjects = activeCategory === "Tous" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section
      id="projects"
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
              Mes réalisations
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-3">
            <span className="bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">
              Projets
            </span>
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent ml-2">
              récents
            </span>
          </h2>
          
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 mx-auto rounded-full" />
          
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Découvrez une sélection de mes projets les plus récents
          </p>
        </div>

        {/* Filtres */}
        <div className={`flex flex-wrap justify-center gap-2 mb-10 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          {categories.map((cat, idx) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-lg shadow-emerald-500/30"
                  : "bg-slate-800/50 text-slate-300 border border-slate-700/50 hover:border-emerald-500/50 hover:text-emerald-400"
              }`}
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grille des projets */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              className={`transform transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="group relative h-full rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm border border-slate-700/50 overflow-hidden hover:border-emerald-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/10">
                {/* Badge catégorie */}
                <div className="absolute top-4 right-4 z-10">
                  <span className="px-2 py-1 text-xs rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    {project.category}
                  </span>
                </div>

                {/* Contenu */}
                <div className="p-6">
                  {/* Icône et titre */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-2 rounded-lg bg-emerald-500/10">
                      <project.icon className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div className="text-xs text-slate-500">{project.year}</div>
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-sm text-slate-300 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Fonctionnalités */}
                  <div className="mb-4">
                    <h4 className="text-xs font-semibold text-emerald-400 mb-2">
                      Fonctionnalités
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {project.features.slice(0, 3).map((feature, fIdx) => (
                        <span
                          key={fIdx}
                          className="px-2 py-0.5 text-xs rounded-full bg-slate-800/50 text-slate-300 border border-slate-700/50"
                        >
                          {feature}
                        </span>
                      ))}
                      {project.features.length > 3 && (
                        <span className="px-2 py-0.5 text-xs rounded-full bg-slate-800/50 text-slate-400">
                          +{project.features.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 text-xs rounded-full bg-slate-800/50 text-slate-400 border border-slate-700/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Stats et liens */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 text-xs text-slate-400">
                        <Star className="w-3 h-3" />
                        <span>{project.stats.stars}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-slate-400">
                        <GitFork className="w-3 h-3" />
                        <span>{project.stats.forks}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-slate-800/50 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all duration-300"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-slate-800/50 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all duration-300"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Effet de brillance au survol */}
                <div 
                  className={`absolute inset-0 pointer-events-none bg-gradient-to-tr from-emerald-500/0 via-emerald-500/0 to-teal-500/0 transition-all duration-500 ${
                    hoveredProject === project.id ? "from-emerald-500/5 via-emerald-500/5 to-teal-500/5" : ""
                  }`} 
                />
              </div>
            </div>
          ))}
        </div>

        {/* Message si aucun projet */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-400">Aucun projet dans cette catégorie pour le moment.</p>
          </div>
        )}

        {/* Call to action */}
        <div className={`mt-12 text-center transition-all duration-700 delay-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <a
            href="https://github.com/tsilavoPrince"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/30 hover:border-emerald-500/60 transition-all duration-300 hover:scale-105 group"
          >
            <Github className="w-4 h-4 text-emerald-400" />
            <span className="text-emerald-400 font-medium text-sm">Voir plus sur GitHub</span>
            <Rocket className="w-4 h-4 text-emerald-400 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;