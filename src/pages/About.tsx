import Navbar from "@/components/Navbar";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-16 max-w-2xl">
          <h1 className="font-heading text-4xl md:text-5xl font-light text-secondary-foreground tracking-tight mb-6">
            Built for <span className="text-primary font-medium">precision.</span>
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Lumina RX is a next-generation pharmacy management platform designed for speed, accuracy, and compliance. We bridge clinical workflows with predictive logistics to ensure every prescription is filled with zero-error confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { stat: "99.98%", label: "Accuracy Rate", desc: "Industry-leading prescription verification powered by multi-layer checks." },
            { stat: "4:08", label: "Avg Fill Time", desc: "From intake to dispense, optimized through predictive queue management." },
            { stat: "50K+", label: "Daily Transactions", desc: "Serving pharmacies across 12 states with real-time inventory sync." },
          ].map((item) => (
            <div key={item.label} className="glass-panel rounded-sm p-8">
              <div className="font-heading text-4xl font-light text-primary mb-2">{item.stat}</div>
              <div className="text-xs font-bold text-secondary-foreground uppercase tracking-widest mb-3">{item.label}</div>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="glass-panel rounded-sm p-8 md:p-12">
          <h2 className="font-heading text-2xl text-secondary-foreground font-medium mb-6">Our Mission</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-muted-foreground leading-relaxed">
            <p>
              We believe pharmacy operations should feel effortless. Lumina RX eliminates friction in every step of the medication workflow — from electronic prescription intake through clinical verification to patient dispensing.
            </p>
            <p>
              Our platform integrates with major EHR systems, drug databases, and insurance networks to provide a single pane of glass for pharmacy teams. Every feature is designed with HIPAA compliance and patient safety at its core.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 flex justify-between items-center py-6 border-t border-border/50 text-[10px] text-muted-foreground/50">
          <span className="font-mono">Encryption: AES-256 Quantum-Ready</span>
          <span className="font-bold uppercase tracking-widest">© 2026 Lumina Operational Systems</span>
        </div>
      </main>
    </div>
  );
};

export default About;
