import { GraduationCap, MapPin } from "lucide-react";

const experience = [
  { period: "Mar 2026 - Aug 2026", title: "NLP Chatbot Research Project", organization: "RSUD Samuda", type: "Thesis", detail: "Built and evaluated a healthcare information chatbot using Indonesian transformer models." },
  { period: "Aug 2025 - Dec 2025", title: "PWA Inventory System", organization: "PT PLN Icon Plus · Central Kalimantan", type: "MBKM Internship", detail: "Designed an operational asset inventory workflow with lending, returns, and history tracking." },
  { period: "Sep 2024 - Dec 2024", title: "Advanced AI Project", organization: "PT Kinema Systrans Multimedia · Infinite Learning", type: "MSIB", detail: "Contributed to an AI-powered plant disease detection platform and cloud deployment." },
];

export const ExperienceSection = () => (
  <section id="experience" className="relative px-4 py-24">
    <div className="container mx-auto grid max-w-6xl gap-12 lg:grid-cols-[.7fr_1.3fr]">
      <div className="text-left"><h2 className="section-title">Learning by <span>shipping.</span></h2><p className="section-copy mx-0">Experience across AI research, web product design, and collaborative delivery.</p><div className="education-card"><GraduationCap size={20} /><div><b>B.Eng. Informatics Engineering</b><span>Universitas Palangka Raya · GPA 3.80 / 4.00</span></div></div></div>
      <ol className="timeline">{experience.map((item) => <li key={item.title}><span className="timeline-dot" /><p className="timeline-period">{item.period} · {item.type}</p><h3>{item.title}</h3><p className="timeline-org"><MapPin size={14} />{item.organization}</p><p>{item.detail}</p></li>)}</ol>
    </div>
  </section>
);
