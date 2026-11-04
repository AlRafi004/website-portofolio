import { cn } from "@/lib/utils";
import { Menu, X, Cpu } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { name: "Home", href: "#hero" },
  { name: "Work", href: "#featured-work" },
  { name: "Experience", href: "#experience" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed w-full z-50 transition-all duration-300",
        isScrolled
          ? "py-3 bg-cyan-950/80 dark:bg-[#07111f]/80 backdrop-blur-xl border-b border-white/10 shadow-lg"
          : "py-5 bg-transparent"
      )}
    >
      <div className="w-full max-w-[1500px] mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#hero"
          className="text-xl font-bold flex items-center gap-2 tracking-tight"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-blue-500 to-violet-500 text-white"><Cpu size={17}/></span>
          <span className="relative z-10">
            <span className="text-slate-900 dark:text-slate-100">
              ALRAFI
            </span>{" "}
            <span className="text-cyan-600 dark:text-cyan-400">
              .LAB
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item, key) => (
            <a
              key={key}
              href={item.href}
              className="text-lg font-medium text-slate-800 dark:text-slate-100 hover:text-cyan-600 dark:hover:text-cyan-400 drop-shadow-sm transition-colors duration-300 flex items-center"
            >
              {item.name}
            </a>
          ))}

          <ThemeToggle />
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center md:hidden gap-2">
          <ThemeToggle isMobile />

          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="p-2 z-50 rounded-xl border border-white/30 dark:border-slate-600/50 bg-white/20 dark:bg-slate-900/40 backdrop-blur-md text-slate-900 dark:text-slate-100 shadow-sm"
            aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={cn(
            "fixed inset-0 z-40 flex flex-col items-center justify-center px-4 transition-all duration-300 md:hidden",
            "bg-white/20 dark:bg-slate-900/60 backdrop-blur-2xl border-t border-white/20 dark:border-slate-700/50",
            isMenuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          )}
        >
          <div className="flex flex-col space-y-8 text-xl w-full max-w-sm">
            {navItems.map((item, key) => (
              <a
                key={key}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="p-4 rounded-2xl bg-white/10 dark:bg-slate-800/30 border border-white/20 dark:border-slate-600/30 text-slate-900 dark:text-slate-100 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-white/30 dark:hover:bg-slate-800/50 transition-all duration-300 text-center font-medium shadow-sm"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};
