import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Website Kedai Kopi",
    description:
      "A simple website for a coffee shop that showcases the business profile, menu list, and an online ordering feature in a responsive and user-friendly design.",
    image: "/projects/project1.png",
    tags: ["JavaScript", "HTML", "CSS"],
    demoUrl: "https://kedai-kopi-latte-amore.vercel.app/",
    githubUrl: "https://github.com/AlRafi004/kedai-kopi-latte-amore",
  },
  {
    id: 2,
    title: "Website To-do-list",
    description:
      "A simple and responsive To-Do List web app that lets users add, delete, and mark tasks as completed.",
    image: "/projects/project2.png",
    tags: ["TailwindCSS", "JavaScript", "HTML", "CSS"],
    demoUrl: "https://website-to-do-list.vercel.app/",
    githubUrl: "https://github.com/AlRafi004/website-to-do-list",
  },
  {
    id: 3,
    title: "Website Anime dan Manga",
    description:
      "Anime search web application built with Next.js, Tailwind CSS, and TypeScript. Displays real-time anime listings from the Jikan API.",
    image: "/projects/project3.png",
    tags: ["React", "Next.js", "TailwindCSS", "TypeScript", "Jikan API"],
    demoUrl: "https://website-anime-manga-rafi.vercel.app/",
    githubUrl: "https://github.com/AlRafi004/website-anime-manga",
  },
];

export const ProjectsSection = () => {
  return (
    <section
      id="projects"
      className="py-24 px-4 relative bg-transparent"
    >
      <div className="container mx-auto max-w-5xl relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center text-slate-800 dark:text-slate-100 drop-shadow-sm">
          Selected <span className="text-cyan-600 dark:text-cyan-400">Builds</span>
        </h2>

        <p className="text-center text-slate-700 dark:text-slate-200 mb-12 max-w-2xl mx-auto drop-shadow-sm">
          Take a look at some of my latest work, thoughtfully built with a focus
          on design, speed, and usability.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="
                group
                rounded-2xl
                overflow-hidden
                relative
                border border-white/20 dark:border-slate-700/50
                bg-white/10 dark:bg-slate-900/30
                backdrop-blur-md
                shadow-xl
                transition-all duration-300
                hover:-translate-y-2
                hover:shadow-[0_15px_40px_-15px_rgba(34,211,238,0.4)]
              "
            >
              {/* Project Image Box */}
              <div className="h-48 relative overflow-hidden border-b border-white/10 dark:border-slate-700/30">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />

                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-slate-900/60 backdrop-blur-sm">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open demo for ${project.title}`}
                    className="flex flex-col items-center gap-1 text-white hover:text-cyan-400 transition-colors p-2 translate-y-4 group-hover:translate-y-0 duration-300"
                  >
                    <ExternalLink size={24} />
                    <span className="text-xs font-medium">Demo</span>
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open GitHub for ${project.title}`}
                    className="flex flex-col items-center gap-1 text-white hover:text-cyan-400 transition-colors p-2 translate-y-4 group-hover:translate-y-0 duration-300 delay-75"
                  >
                    <Github size={24} />
                    <span className="text-xs font-medium">Code</span>
                  </a>
                </div>
              </div>

              {/* Project Content Box */}
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4 justify-center">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="
                        px-3 py-1
                        text-[10px] sm:text-xs font-medium
                        rounded-full
                        bg-cyan-500/20 dark:bg-cyan-400/10
                        border border-cyan-300/30
                        text-cyan-900 dark:text-cyan-100
                        shadow-sm
                      "
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-slate-100 drop-shadow-sm">
                  {project.title}
                </h3>

                <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex justify-start items-center space-x-4 border-t border-white/10 dark:border-slate-700/30 pt-4 mt-auto">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open demo for ${project.title}`}
                    className="
                      text-slate-800 dark:text-slate-300
                      hover:text-cyan-600 dark:hover:text-cyan-400
                      transition-colors duration-300
                    "
                  >
                    <ExternalLink size={20} />
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open GitHub for ${project.title}`}
                    className="
                      text-slate-800 dark:text-slate-300
                      hover:text-cyan-600 dark:hover:text-cyan-400
                      transition-colors duration-300
                    "
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Check My Github Button */}
        <div className="text-center mt-14">
          <a
            href="https://github.com/AlRafi004"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/40 backdrop-blur-md border border-cyan-300/30 text-slate-900 dark:text-white transition-all duration-300 shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_25px_rgba(34,211,238,0.4)] font-medium mx-auto w-fit"
          >
            Check My Github
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};
