import Navbar from "@/components/Navbar";
import { Link } from "react-router-dom";

const features = [
  {
    icon: "📦",
    title: "Smart Inventory",
    desc: "Real-time stock tracking with automated reorder alerts and predictive analytics.",
  },
  {
    icon: "💊",
    title: "Prescription Management",
    desc: "Streamlined workflow from intake to dispensing with clinical verification.",
  },
  {
    icon: "👥",
    title: "Patient Records",
    desc: "Secure, HIPAA-compliant patient profiles with full medication history.",
  },
  {
    icon: "📊",
    title: "Analytics & Reports",
    desc: "Insightful dashboards for tracking performance, compliance, and trends.",
  },
];

const stats = [
  { value: "99.9%", label: "Accuracy Rate" },
  { value: "2,400+", label: "Pharmacies Served" },
  { value: "4 min", label: "Avg Fill Time" },
  { value: "24/7", label: "Support Available" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-primary-light/50" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
              <span className="size-2 bg-primary rounded-full animate-pulse" />
              Next-gen pharmacy management
            </div>
            <h1 className="font-heading text-4xl md:text-6xl font-extrabold text-foreground leading-[1.1] tracking-tight mb-6">
              Manage your pharmacy with{" "}
              <span className="text-primary">confidence</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
              PharmaCare simplifies every step — from inventory tracking to prescription dispensing. Built for modern pharmacies that demand speed and precision.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/prescriptions"
                className="green-gradient green-glow px-8 py-3.5 rounded-lg text-primary-foreground font-bold text-sm hover:opacity-90 transition-all"
              >
                Get Started
              </Link>
              <Link
                to="/contact"
                className="px-8 py-3.5 rounded-lg border-2 border-foreground text-foreground font-bold text-sm hover:bg-foreground hover:text-background transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-background">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-heading text-3xl md:text-4xl font-extrabold text-foreground">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Everything you need to run your pharmacy
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            A complete suite of tools designed for pharmacists, by pharmacists.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="soft-card p-6 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all group"
            >
              <div className="size-12 rounded-lg bg-primary-light flex items-center justify-center text-2xl mb-4 group-hover:animate-float">
                {feature.icon}
              </div>
              <h3 className="font-heading font-bold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="green-gradient">
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-primary-foreground mb-4">
            Ready to modernize your pharmacy?
          </h2>
          <p className="text-primary-foreground/80 max-w-md mx-auto mb-8">
            Join thousands of pharmacies using PharmaCare for faster, safer operations.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-3.5 bg-background text-foreground font-bold text-sm rounded-lg hover:bg-foreground hover:text-background transition-all"
          >
            Get In Touch
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2.5">
            <div className="size-7 green-gradient rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-heading font-extrabold text-xs">+</span>
            </div>
            <span className="font-heading font-bold text-foreground">
              Pharma<span className="text-primary">Care</span>
            </span>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <Link to="/inventory" className="hover:text-foreground transition-colors">Inventory</Link>
            <Link to="/prescriptions" className="hover:text-foreground transition-colors">Prescriptions</Link>
            <Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link>
          </div>
          <p className="text-xs text-muted-foreground">© 2026 PharmaCare. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
