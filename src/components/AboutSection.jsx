import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section
      id="about"
      className="py-24 px-4 relative bg-transparent"
    >
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-slate-800 dark:text-slate-100 drop-shadow-sm">
          Engineering <span className="text-cyan-600 dark:text-cyan-400">Profile</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Side */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-slate-800 dark:text-slate-100 drop-shadow-sm">
              Explorer of Smart Systems & Digital Tech
            </h3>

            <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
              I enjoy creating digital solutions from web applications and data
              systems to experimenting with automation and artificial
              intelligence. My interests span across web development, data
              management, and exploring emerging technologies.
            </p>

            <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
              I once joined the Advanced AI division in a cross-disciplinary
              tech project, which strengthened my passion for combining
              creativity with technology to make real impact. For me, learning
              technology is a never-ending journey — a path to continuously grow
              and contribute.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-6 justify-center w-full">
              {/* Primary Button */}
              <a 
                href="#contact" 
                className="flex-1 sm:flex-none sm:min-w-[180px] flex items-center justify-center px-6 py-3 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/40 backdrop-blur-md border border-cyan-300/30 text-white transition-all duration-300 shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_25px_rgba(34,211,238,0.4)] font-medium"
              >
                Get In Touch
              </a>

              {/* Secondary Button */}
              <a
<<<<<<< HEAD
                href="https://drive.google.com/file/d/151-HQUfGbaxraVQP2KEdxYDnVWgn-NC-/view?usp=drive_link"
=======
                href="https://drive.google.com/file/d/1ETa6XrsAMohk1Tq-_NbrnfZtZklgsyjT/view?usp=sharing"
>>>>>>> 7f594f8 (ganti tema)
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none sm:min-w-[180px] flex items-center justify-center px-6 py-3 rounded-xl bg-white/10 dark:bg-slate-800/50 hover:bg-white/20 dark:hover:bg-slate-700/50 backdrop-blur-md border border-white/20 dark:border-slate-600/50 text-white transition-all duration-300 shadow-lg font-medium"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Right Side */}
          <div className="grid grid-cols-1 gap-6">
            {/* Card 1 */}
            <div className="p-6 rounded-2xl bg-white/20 dark:bg-slate-900/30 backdrop-blur-md border border-white/30 dark:border-slate-700/50 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/20 group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-cyan-500/20 dark:bg-cyan-400/20 backdrop-blur-sm border border-cyan-300/20 group-hover:scale-110 transition-transform duration-300">
                  <Code className="h-6 w-6 text-cyan-700 dark:text-cyan-300" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg text-slate-900 dark:text-slate-100">
                    Web Development
                  </h4>
                  <p className="text-slate-700 dark:text-slate-300 text-justify mt-1 text-sm leading-relaxed">
                    Developing functional and user-friendly websites that
                    prioritize accessibility, responsiveness, and a smooth user
                    experience, using widely adopted web development practices.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="p-6 rounded-2xl bg-white/20 dark:bg-slate-900/30 backdrop-blur-md border border-white/30 dark:border-slate-700/50 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/20 group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-cyan-500/20 dark:bg-cyan-400/20 backdrop-blur-sm border border-cyan-300/20 group-hover:scale-110 transition-transform duration-300">
                  <User className="h-6 w-6 text-cyan-700 dark:text-cyan-300" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg text-slate-900 dark:text-slate-100">
                    AI & Machine Learning
                  </h4>
                  <p className="text-slate-700 dark:text-slate-300 text-justify mt-1 text-sm leading-relaxed">
                    Exploring intelligent systems through real-world projects,
                    including plant disease detection using AI and user research
                    for smart applications.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="p-6 rounded-2xl bg-white/20 dark:bg-slate-900/30 backdrop-blur-md border border-white/30 dark:border-slate-700/50 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/20 group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-cyan-500/20 dark:bg-cyan-400/20 backdrop-blur-sm border border-cyan-300/20 group-hover:scale-110 transition-transform duration-300">
                  <Briefcase className="h-6 w-6 text-cyan-700 dark:text-cyan-300" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg text-slate-900 dark:text-slate-100">
                    Project & Team Management
                  </h4>
                  <p className="text-slate-700 dark:text-slate-300 text-justify mt-1 text-sm leading-relaxed">
                    Leading and supporting projects by ensuring effective
                    teamwork, organized planning, and consistent execution from
                    start to finish.
                  </p>
                </div>
              </div>
            </div>
            
          </div>
          {/* End Right Side */}
        </div>
      </div>
    </section>
  );
};
