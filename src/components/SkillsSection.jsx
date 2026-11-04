import { useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
  // Frontend
  { name: "HTML5", icon: "/icons/HTML5.png", category: "frontend" },
  { name: "CSS3", icon: "/icons/CSS3.png", category: "frontend" },
  { name: "JavaScript", icon: "/icons/JavaScript.png", category: "frontend" },
  { name: "React", icon: "/icons/React.png", category: "frontend" },
  { name: "TypeScript", icon: "/icons/TypeScript.png", category: "frontend" },
  { name: "Tailwind CSS", icon: "/icons/Tailwind CSS.png", category: "frontend" },
  { name: "Next.js", icon: "/icons/Next.js.png", category: "frontend" },
  // Backend
  { name: "Node.js", icon: "/icons/Node.js.png", category: "backend" },
  { name: "MySQL", icon: "/icons/MySQL.png", category: "backend" },
  { name: "PostgreSQL", icon: "/icons/PostgresSQL.png", category: "backend" },
  // AI & data
  { name: "PyTorch", icon: "/icons/Python.png", category: "ai-data" },
  { name: "Hugging Face", icon: "/icons/Python.png", category: "ai-data" },
  { name: "IndoBERT / NLP", icon: "/icons/Python.png", category: "ai-data" },
  { name: "Pandas & scikit-learn", icon: "/icons/Jupyter.png", category: "ai-data" },
  { name: "OpenCV", icon: "/icons/Python.png", category: "ai-data" },
  // Tools
  { name: "Git/GitHub", icon: "/icons/Git.png", category: "tools" },
  { name: "Docker", icon: "/icons/Docker.png", category: "tools" },
  { name: "Postman", icon: "/icons/Postman.png", category: "tools" },
  { name: "Figma", icon: "/icons/Figma.png", category: "tools" },
  { name: "Canva", icon: "/icons/Canva.png", category: "tools" },
  { name: "VS Code", icon: "/icons/Visual Studio Code (VS Code).png", category: "tools" },
  { name: "Jupyter Notebook", icon: "/icons/Jupyter.png", category: "tools" },
  // Others
  { name: "Python", icon: "/icons/Python.png", category: "others" },
  { name: "C++", icon: "/icons/CPlusPlus.png", category: "others" },
  { name: "PHP", icon: "/icons/PHP.png", category: "others" },
  { name: "C", icon: "/icons/C.png", category: "others" },
  { name: "Java", icon: "/icons/Java.png", category: "others" },
];

const categories = ["all", "ai-data", "frontend", "backend", "tools", "others"];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 relative bg-transparent">
      <div className="container mx-auto max-w-5xl relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-slate-800 dark:text-slate-100 drop-shadow-sm">
          Technology <span className="text-cyan-600 dark:text-cyan-400">Stack</span>
        </h2>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-6 py-2 rounded-full transition-all duration-300 capitalize backdrop-blur-md border",
                activeCategory === category
                  ? "bg-cyan-500/20 text-cyan-900 dark:text-cyan-100 border-cyan-400/50 shadow-lg"
                  : "bg-white/10 dark:bg-slate-900/30 text-slate-800 dark:text-slate-200 border-white/20 dark:border-slate-700/50 hover:bg-white/20 dark:hover:bg-slate-800/50"
              )}
            >
              {category === "ai-data" ? "AI & Data" : category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="p-6 rounded-2xl flex items-center gap-4 border border-white/20 dark:border-slate-700/50 bg-white/10 dark:bg-slate-900/30 backdrop-blur-md shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-12 h-12 flex-shrink-0 p-2 rounded-xl bg-white/10 dark:bg-slate-800/50 border border-white/10">
                <img
                  src={skill.icon}
                  alt={skill.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-slate-900 dark:text-slate-100 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  {skill.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
