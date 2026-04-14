import Navbar from "@/components/Navbar";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="font-heading text-4xl font-light text-secondary-foreground tracking-tight mb-2">
            Contact <span className="text-primary font-medium">Uplink</span>
          </h1>
          <p className="text-muted-foreground">Reach the Lumina RX support team or connect with your clinical network.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="glass-panel rounded-sm p-8">
            <h2 className="font-heading text-xl text-secondary-foreground font-medium mb-6">Send a Message</h2>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block mb-2">Full Name</label>
                <input
                  type="text"
                  className="w-full bg-muted border border-border rounded-sm px-4 py-3 text-sm text-secondary-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block mb-2">Email</label>
                <input
                  type="email"
                  className="w-full bg-muted border border-border rounded-sm px-4 py-3 text-sm text-secondary-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="you@pharmacy.com"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full bg-muted border border-border rounded-sm px-4 py-3 text-sm text-secondary-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                  placeholder="Describe your inquiry..."
                />
              </div>
              <button className="w-full px-6 py-3 bg-secondary-foreground text-background font-bold text-sm rounded-sm hover:bg-primary transition-all uppercase tracking-tight">
                Transmit Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            {[
              { label: "Operations Center", value: "+1 (555) 842-0099", sub: "Mon–Fri, 6AM–10PM PST" },
              { label: "Emergency Line", value: "+1 (555) 842-0001", sub: "24/7 Critical Support" },
              { label: "Email", value: "ops@luminarx.io", sub: "Response within 2 hours" },
              { label: "Headquarters", value: "420 Pharma Blvd, Suite 800", sub: "San Francisco, CA 94105" },
            ].map((info) => (
              <div key={info.label} className="glass-panel rounded-sm p-6">
                <div className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-2">{info.label}</div>
                <div className="text-lg text-secondary-foreground font-heading font-medium">{info.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{info.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contact;
