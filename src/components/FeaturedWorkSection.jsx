import { Bot, Building2, CheckCircle2, FlaskConical } from "lucide-react";

const featuredWork = [
  {
    label: "THESIS · NLP",
    icon: Bot,
    title: "Healthcare Information Chatbot",
    organization: "RSUD Samuda",
    description: "Designed and evaluated an Indonesian intent-classification chatbot to make hospital information easier to access.",
    highlights: ["Fine-tuned IndoBERT and IndoBERT-Lite", "Built an intent dataset from interview data", "Applied confidence thresholds and rule-based overrides"],
    tags: ["Python", "PyTorch", "Hugging Face", "IndoBERT", "NLP"],
    metric: "99.32%",
    metricLabel: "best accuracy & F1-score",
  },
  {
    label: "INTERNSHIP · PWA",
    icon: Building2,
    title: "Corporate Inventory PWA",
    organization: "PT PLN Icon Plus · Central Kalimantan",
    description: "Designed a Progressive Web App for recording, lending, returning, and tracing technical asset history.",
    highlights: ["Mapped operational inventory workflows", "Designed real-time asset history flows", "Used database constraints for data consistency"],
    tags: ["PWA", "PHP", "MySQL", "Stored Procedure", "Trigger"],
    metric: "End-to-end",
    metricLabel: "inventory workflow design",
  },
];

export const FeaturedWorkSection = () => (
  <section id="featured-work" className="relative px-4 py-24">
    <div className="container mx-auto max-w-6xl">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <h2 className="section-title">Applied AI, built for <span>real use.</span></h2>
        <p className="section-copy">A selection of research and product work that connects machine learning with dependable software delivery.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {featuredWork.map(({ icon: Icon, label, title, organization, description, highlights, tags, metric, metricLabel }) => (
          <article key={title} className="featured-card">
            <div className="featured-card-top"><span className="featured-icon"><Icon size={23} /></span><span className="font-mono text-[.68rem] tracking-[.16em] text-cyan-300">{label}</span></div>
            <p className="mt-7 text-sm text-cyan-200/75">{organization}</p>
            <h3>{title}</h3><p className="featured-description">{description}</p>
            <ul>{highlights.map((highlight) => <li key={highlight}><CheckCircle2 size={16} />{highlight}</li>)}</ul>
            <div className="mt-7 flex items-end justify-between gap-4 border-t border-white/10 pt-5"><div className="flex flex-wrap gap-2">{tags.map((tag) => <span className="tech-chip" key={tag}>{tag}</span>)}</div><div className="shrink-0 text-right"><strong>{metric}</strong><span>{metricLabel}</span></div></div>
          </article>
        ))}
      </div>
      <div className="mt-7 grid gap-4 rounded-2xl border border-cyan-400/15 bg-cyan-400/[.04] p-5 text-left md:grid-cols-[auto_1fr_auto] md:items-center">
        <span className="featured-icon"><FlaskConical size={21} /></span><p className="m-0 text-sm text-slate-300"><b className="text-white">Advanced AI experience:</b> collaborated on PlantWise, a plant disease detection platform, covering user research, image-scan features, testing, and IBM Cloud deployment.</p><span className="font-mono text-xs text-cyan-300">INFINITE LEARNING · 2024</span>
      </div>
    </div>
  </section>
);
