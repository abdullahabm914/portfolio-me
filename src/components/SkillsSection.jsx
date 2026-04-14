import { useEffect, useRef } from "react";

const skills = [
  { num: "01", title: "Frontend Architect", description: "Weaving intricate interfaces with responsive design principles, state management, and performance optimization.", borderClass: "neon-border-green" },
  { num: "02", title: "Backend Engineer", description: "Building robust, scalable, and secure server-side logic. Focused on efficient data flow and API design.", borderClass: "neon-border-blue" },
  { num: "03", title: "Creative Technologist", description: "Exploring the intersection of art, design, and technology. Developing novel interactions.", borderClass: "neon-border-purple" },
];

const techStack = ["CSS","HTML","React", "JavaScript", "Node.js", "Python", "AWS", "Tailwind","SQL","PHP","LARAVEL"];

const SkillsSection = () => {
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("animate-fade-in-up"); });
    }, { threshold: 0.1 });
    ref.current?.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" ref={ref} className="relative py-32 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-20">
          <h2 className="reveal opacity-0 font-display text-4xl md:text-5xl font-bold mb-6">DECONSTRUCTED <span className="text-primary">SKILLS</span></h2>
          <p className="reveal opacity-0 font-body text-lg text-muted-foreground max-w-2xl mx-auto" style={{ animationDelay: "0.2s" }}>Assembling the core components of my craft.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {skills.map((s, i) => (
            <div key={s.num} className={`reveal opacity-0 glass-card border-2 ${s.borderClass} rounded-xl p-8 transition-all duration-500 hover:-translate-y-2 group`} style={{ animationDelay: `${i * 0.2}s` }}>
              <div className="font-display text-4xl font-bold text-primary mb-4">{s.num}</div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-3">{s.title}</h3>
              <p className="font-body text-muted-foreground">{s.description}</p>
            </div>
          ))}
        </div>
        <div className="reveal opacity-0 overflow-hidden" style={{ animationDelay: "0.6s" }}>
          <p className="font-body text-sm uppercase tracking-widest text-muted-foreground text-center mb-8">Tech Stack</p>
          <div className="flex gap-6 flex-wrap justify-center">
            {techStack.map((t) => (
              <span key={t} className="px-6 py-3 glass-card rounded-lg font-display text-sm text-muted-foreground hover:text-primary border border-border transition-all duration-300 cursor-default">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
