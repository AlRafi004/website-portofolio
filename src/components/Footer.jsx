import { ArrowUp } from "lucide-react";

export const Footer = () => {
  return (
    <footer
      className="
        py-8 px-6 mt-12
        flex flex-wrap justify-between items-center
        border-t border-white/20 dark:border-slate-700/50
        bg-white/10 dark:bg-slate-900/30
        backdrop-blur-md
        relative z-10
      "
    >
      <p className="text-sm font-medium text-slate-800 dark:text-slate-200 drop-shadow-sm">
        &copy; {new Date().getFullYear()} Created by Rafi Jakson.
      </p>

      <a
        href="#hero"
        aria-label="Scroll to top"
        className="
          p-3 rounded-full
          bg-cyan-500/20 hover:bg-cyan-500/40
          backdrop-blur-md
          border border-cyan-300/30
          text-cyan-900 dark:text-cyan-50
          shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_25px_rgba(34,211,238,0.4)]
          transition-all duration-300 hover:-translate-y-1
        "
      >
        <ArrowUp size={20} />
      </a>
    </footer>
  );
};