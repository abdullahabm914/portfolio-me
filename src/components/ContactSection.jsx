import { useEffect, useRef, useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("animate-fade-in-up");
      });
    }, { threshold: 0.1 });

    ref.current?.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const handleSubmit = (e) => { e.preventDefault(); };

  const inputClass =
    "w-full py-4 px-6 rounded-lg bg-muted border-2 border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 font-body text-foreground placeholder:text-muted-foreground outline-none";

  return (
    <section id="contact" ref={ref} className="relative py-32 px-6">
      <div className="container mx-auto">
        
        <div className="text-center mb-20">
          <h2 className="reveal opacity-0 font-display text-4xl md:text-5xl font-bold mb-6">
            INITIATE <span className="text-primary">CONTACT</span>
          </h2>
          <p className="reveal opacity-0 font-body text-lg text-muted-foreground max-w-2xl mx-auto" style={{ animationDelay: "0.2s" }}>
            Ready to build something extraordinary? Let's connect.
          </p>
        </div>

        {/* GRID START */}
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">

          {/* LEFT SIDE (Contact Info) */}
          <div className="space-y-6 reveal opacity-0">
            {[
              { icon: Mail, label: "Email", value: "irshadabdullah914@gmail.com" },
              { icon: Phone, label: "Phone", value: "03074673864" },
              { icon: MapPin, label: "Location", value: "Lahore, Pakistan" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <item.icon size={20} className="text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">{item.label}</div>
                  <div className="text-foreground font-medium">{item.value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT SIDE (Form) */}
          <div className="reveal opacity-0 glass-card p-8 md:p-12 rounded-xl border-2 neon-border-purple">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">

              <div>
                <label className="block font-body text-sm uppercase tracking-wider text-muted-foreground mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Abdullah abm"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block font-body text-sm uppercase tracking-wider text-muted-foreground mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="irshadabdullah914@gmail.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block font-body text-sm uppercase tracking-wider text-muted-foreground mb-2">
                  Your Message
                </label>
                <textarea
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  className="px-12 py-4 font-body text-lg font-bold border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-500 uppercase tracking-wider"
                >
                  Send Signal
                </button>
              </div>

            </form>
          </div>

        </div>
        {/* GRID END */}

      </div>
    </section>
  );
};

export default ContactSection;