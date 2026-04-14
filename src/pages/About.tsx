import Navbar from "@/components/Navbar";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="relative overflow-hidden bg-primary-light/50">
        <div className="absolute top-10 right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-6 py-16 relative">
          <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-foreground tracking-tight mb-4">
            About <span className="text-primary">PharmaCare</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-lg">
            Built for precision. Designed for pharmacists who care about speed, safety, and compliance.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { stat: "99.98%", label: "Accuracy Rate", desc: "Industry-leading prescription verification." },
            { stat: "4:08", label: "Avg Fill Time", desc: "Optimized through predictive queue management." },
            { stat: "50K+", label: "Daily Transactions", desc: "Serving pharmacies across 12 states." },
          ].map((item) => (
            <div key={item.label} className="soft-card p-8">
              <div className="font-heading text-4xl font-extrabold text-primary mb-2">{item.stat}</div>
              <div className="text-xs font-bold text-foreground uppercase tracking-wider mb-3">{item.label}</div>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="soft-card p-8 md:p-12 mb-12">
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Our Mission</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-muted-foreground leading-relaxed">
            <p>We believe pharmacy operations should feel effortless. PharmaCare eliminates friction in every step — from electronic prescription intake through clinical verification to patient dispensing.</p>
            <p>Our platform integrates with major EHR systems, drug databases, and insurance networks to provide a single pane of glass for pharmacy teams. Every feature is HIPAA-compliant and patient-safety first.</p>
          </div>
        </div>

        <div className="text-center">
          <Link to="/contact" className="inline-block green-gradient green-glow px-8 py-3.5 rounded-lg text-primary-foreground font-bold text-sm hover:opacity-90 transition-all">
            Get In Touch
          </Link>
        </div>
      </main>
    </div>
  );
};

export default About;
