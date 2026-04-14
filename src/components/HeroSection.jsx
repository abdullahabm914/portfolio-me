import { useEffect, useRef } from "react";

const HeroSection = () => {
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("animate-fade-in-up");
      });
    }, { threshold: 0.1 });

    ref.current?.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center text-center px-6 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px] animate-glow-pulse" />
        <div
          className="absolute top-1/3 left-1/4 w-[300px] h-[300px] rounded-full bg-secondary/10 blur-[100px] animate-glow-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/10 blur-[100px] animate-glow-pulse"
          style={{ animationDelay: "2s" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl">
        
        {/* Profession */}
        <p className="reveal opacity-0 font-body text-primary text-sm uppercase tracking-[0.3em] mb-6">
          FULL STACK WEB DEVELOPER
        </p>

        {/* Name */}
        <h1
          className="reveal opacity-0 font-display text-5xl md:text-7xl font-bold mb-6 leading-tight"
          style={{ animationDelay: "0.2s" }}
        >
          ABDULLAH <span className="text-primary glow-green">IRSHAD</span>
        </h1>

        {/* Description */}
        <p
          className="reveal opacity-0 font-body text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto"
          style={{ animationDelay: "0.4s" }}
        >
          I am Abdullah irshad, a passionate Web Developer creating modern, responsive and user-friendly websites.
        </p>

        {/* Buttons */}
        <div
          className="reveal opacity-0 flex flex-col sm:flex-row justify-center gap-4"
          style={{ animationDelay: "0.6s" }}
        >
          <a
            href="#projects"
            className="px-10 py-4 font-body text-lg font-semibold border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-500"
          >
            My Projects
          </a>

          <a
            href="#contact"
            className="px-10 py-4 font-body text-lg font-semibold border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground transition-all duration-500"
          >
            Contact Me
          </a>
        </div>

        {/* Scroll Indicator */}
        <div
          className="reveal opacity-0 mt-16 animate-float"
          style={{ animationDelay: "1s" }}
        >
          <div className="w-6 h-10 border-2 border-muted-foreground rounded-full mx-auto flex justify-center">
            <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-glow-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;