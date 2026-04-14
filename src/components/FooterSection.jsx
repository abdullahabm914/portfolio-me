const FooterSection = () => (
  <footer className="py-12 px-6 border-t border-border">
    <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <p className="font-display text-lg font-bold text-primary glow-green">&lt;DEV/&gt;</p>
      <div className="flex gap-6">
        {["GitHub", "LinkedIn", "Twitter", "Dribbble"].map((s) => (
          <a key={s} href="#" className="font-body text-sm text-muted-foreground hover:text-primary transition-colors duration-300">{s}</a>
        ))}
      </div>
      <p className="font-body text-sm text-muted-foreground">© 2026 SYNAPSE. All rights reserved.</p>
    </div>
  </footer>
);

export default FooterSection;
