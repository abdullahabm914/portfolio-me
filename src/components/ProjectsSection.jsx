import { useEffect, useRef } from "react";

const projects = [
  { title: "Project Chimera", description: "An AI-driven generative art platform pushing visual frontiers.", tags: ["React", "Python", "TensorFlow"], color: "primary", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=500&fit=crop" },
  { title: "Quantum Ledger", description: "Revolutionary blockchain technology for secure decentralized data.", tags: ["Solidity", "Node.js", "Web3"], color: "secondary", image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=500&fit=crop" },
  { title: "Neural Visualizer", description: "Interactive tool for understanding complex ML models through 3D visualization.", tags: ["Three.js", "JavaScript", "D3"], color: "primary", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=500&fit=crop" },
  { title: "Cosmic Data Core", description: "Distributed data storage for extreme scalability and fault tolerance.", tags: ["Go", "Kubernetes", "gRPC"], color: "secondary", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=500&fit=crop" },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("animate-fade-in-up"); });
    }, { threshold: 0.05 });
    ref.current?.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="projects" ref={ref} className="relative py-32 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-20">
          <h2 className="reveal opacity-0 font-display text-4xl md:text-5xl font-bold mb-6">PROJECT <span className="text-secondary">BREAKDOWN</span></h2>
          <p className="reveal opacity-0 font-body text-lg text-muted-foreground max-w-2xl mx-auto" style={{ animationDelay: "0.2s" }}>Selected works that exemplify my design philosophy.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((p, i) => (
            <div key={p.title} className="reveal opacity-0 group relative overflow-hidden rounded-xl glass-card transition-all duration-700 hover:-translate-y-2" style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="relative w-full aspect-video overflow-hidden">
                <img src={p.image} alt={p.title} loading="lazy" className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
              </div>
              <div className="relative p-8 -mt-16">
                <div className="flex gap-2 mb-4">
                  {p.tags.map((tag) => <span key={tag} className="px-3 py-1 text-xs font-display border border-border rounded-full text-muted-foreground">{tag}</span>)}
                </div>
                <h3 className={`font-display text-2xl font-bold mb-3 group-hover:text-${p.color} transition-colors duration-500`}>{p.title}</h3>
                <p className="font-body text-muted-foreground mb-6">{p.description}</p>
                <a href="#" className={`font-body font-semibold text-${p.color} border-b-2 border-${p.color} inline-flex items-center gap-2 hover:gap-3 transition-all duration-300`}>
                  Explore Project
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;