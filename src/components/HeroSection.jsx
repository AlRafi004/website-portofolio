import { ArrowDown, ArrowUpRight, BrainCircuit, Database, Download, Github, Workflow } from "lucide-react";

const signals = [
  { icon: BrainCircuit, label: "Applied AI", value: "Research → product" },
  { icon: Workflow, label: "Full-stack", value: "End-to-end systems" },
  { icon: Database, label: "Data-minded", value: "Useful decisions" },
];

export const HeroSection = () => (
  <section id="hero" className="ai-hero relative flex min-h-screen items-center px-4 pt-24">
    <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 py-20 lg:grid-cols-[1.1fr_.9fr]">
      <div className="text-center lg:text-left">
        <div className="ai-eyebrow mx-auto lg:mx-0"><span /> Available for opportunities</div>
        <p className="mt-8 font-mono text-sm text-blue-300">{"// APPLIED AI PRODUCT ENGINEER"}</p>
        <h1 className="mt-4 text-5xl font-semibold leading-[1.04] tracking-[-.055em] text-white sm:text-6xl lg:text-7xl">Building digital products with <span className="ai-gradient-text">intelligence.</span></h1>
        <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg lg:mx-0">Muhammad Hadianur Al Rafi — a full-stack engineer exploring practical AI systems, thoughtful interfaces, and dependable software.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start"><a href="#featured-work" className="ai-button">Explore work <ArrowUpRight size={18} /></a><a href="/Muhammad-Hadianur-Al-Rafi-CV.pdf" download className="ai-button-secondary"><Download size={17} /> Download CV</a><a href="https://github.com/AlRafi004" target="_blank" rel="noopener noreferrer" aria-label="Open GitHub profile" className="ai-icon-button"><Github size={18} /></a></div>
      </div>
        <div className="ai-dashboard">
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-5"><div><p className="text-xs font-medium uppercase tracking-[.22em] text-slate-400">ENGINEERING FOCUS</p><p className="mt-1 text-sm text-white">AI and full-stack product delivery</p></div><span className="ai-live"><i /> Available</span></div>
        <div className="grid gap-3 p-4">{signals.map(({ icon: Icon, label, value }, index) => <div className="ai-signal" key={label}><span className="ai-signal-icon"><Icon size={19} /></span><div><p>{label}</p><strong>{value}</strong></div><em>0{index + 1}</em></div>)}</div>
        <div className="mx-4 mb-4 rounded-xl border border-blue-400/15 bg-blue-400/[.06] p-4"><p className="m-0 text-sm leading-6 text-slate-300">From research and data preparation to usable, end-to-end digital products.</p></div>
      </div>
    </div>
    <a href="#about" className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-slate-500 transition hover:text-white" aria-label="Scroll down"><ArrowDown size={20} /></a>
  </section>
);
