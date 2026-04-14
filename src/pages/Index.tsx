import Navbar from "@/components/Navbar";

const MetricCard = ({ label, value, sub, subColor }: { label: string; value: string; sub?: string; subColor?: string }) => (
  <div className="glass-panel rounded-sm p-6">
    <span className="text-[10px] font-bold text-secondary-foreground uppercase tracking-[0.2em] block mb-3">{label}</span>
    <div className="flex items-baseline gap-2">
      <span className="font-heading text-3xl font-light text-secondary-foreground tabular-nums">{value}</span>
      {sub && <span className={`text-xs font-medium ${subColor || "text-muted-foreground"}`}>{sub}</span>}
    </div>
  </div>
);

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero */}
        <div className="mb-12">
          <h1 className="font-heading text-4xl md:text-5xl font-light text-secondary-foreground leading-[1.1] mb-6 tracking-tight">
            Predictive pharmacology at{" "}
            <span className="text-primary font-medium">zero latency.</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-[55ch] mb-8 leading-relaxed">
            Command center for high-velocity pharmaceutical logistics. Synchronizing clinical accuracy with predictive inventory movements.
          </p>
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-secondary-foreground text-background font-bold text-sm rounded-sm hover:bg-primary transition-all">
              INITIALIZE WORKFLOW
            </button>
            <button className="px-6 py-3 border border-border text-secondary-foreground font-bold text-sm rounded-sm hover:bg-muted transition-all uppercase tracking-tight">
              View Log Audit
            </button>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <MetricCard label="Dispensed / 24h" value="1,842" sub="+12.4%" subColor="text-success" />
          <MetricCard label="Active Orders" value="47" sub="3 urgent" subColor="text-warning" />
          <MetricCard label="Inventory Health" value="96.2%" sub="Optimal" />
          <MetricCard label="Avg Fill Time" value="4:08" sub="min:sec" />
        </div>

        {/* Three Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Inventory */}
          <div className="glass-panel rounded-sm flex flex-col">
            <div className="p-4 border-b border-border flex justify-between items-center">
              <span className="text-xs font-bold text-secondary-foreground uppercase tracking-widest">Predictive Stock</span>
              <span className="text-[10px] text-primary">Auto-refill On</span>
            </div>
            <div className="p-4 space-y-4 flex-1">
              {[
                { name: "Amoxicillin 500mg", batch: "#X99-422", units: "42 Units", status: "Low Stock", color: "text-warning" },
                { name: "Atorvastatin 20mg", batch: "#B21-881", units: "1,204 Units", status: "Optimal", color: "text-muted-foreground" },
                { name: "Lisinopril 10mg", batch: "#K44-019", units: "892 Units", status: "Optimal", color: "text-muted-foreground" },
              ].map((item) => (
                <div key={item.batch} className="flex justify-between items-center">
                  <div>
                    <div className="text-sm text-secondary-foreground font-medium">{item.name}</div>
                    <div className="text-[10px] text-muted-foreground">Batch {item.batch}</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-mono ${item.color}`}>{item.units}</div>
                    <div className={`text-[10px] uppercase font-bold ${item.color}`}>{item.status}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 bg-muted border-t border-border">
              <span className="text-[10px] font-bold text-secondary-foreground uppercase tracking-tighter flex items-center justify-between">
                Manage Catalog <span>→</span>
              </span>
            </div>
          </div>

          {/* Active Stream */}
          <div className="glass-panel rounded-sm flex flex-col">
            <div className="p-4 border-b border-border flex justify-between items-center">
              <span className="text-xs font-bold text-secondary-foreground uppercase tracking-widest">Active Stream</span>
              <span className="text-[10px] text-success">Live Processing</span>
            </div>
            <div className="p-4 space-y-4 flex-1">
              {[
                { id: "#8842", doc: "Dr. Thorne", status: "Verifying", time: "1:42s", highlight: true },
                { id: "#8841", doc: "Dr. Vance", status: "Dispensing", time: "3:15s", highlight: false },
                { id: "#8840", doc: "Dr. Thorne", status: "Packaging", time: "4:08s", highlight: false },
              ].map((order) => (
                <div key={order.id} className={`flex items-center gap-4 border-l-2 pl-4 py-1 ${order.highlight ? "border-primary" : "border-border"}`}>
                  <div>
                    <div className="text-sm text-secondary-foreground font-medium uppercase">Order {order.id}</div>
                    <div className="text-[10px] text-muted-foreground">Clinician: {order.doc}</div>
                  </div>
                  <div className="ml-auto text-right">
                    <div className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${order.highlight ? "text-primary bg-primary/10" : "text-muted-foreground bg-muted"}`}>
                      {order.status}
                    </div>
                    <div className="text-[10px] text-muted-foreground font-mono">{order.time}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 bg-muted border-t border-border">
              <span className="text-[10px] font-bold text-secondary-foreground uppercase tracking-tighter flex items-center justify-between">
                Open Console <span>→</span>
              </span>
            </div>
          </div>

          {/* Clinical Uplink */}
          <div className="glass-panel rounded-sm flex flex-col">
            <div className="p-4 border-b border-border flex justify-between items-center">
              <span className="text-xs font-bold text-secondary-foreground uppercase tracking-widest">Clinical Uplink</span>
              <span className="text-[10px] text-muted-foreground">4 Direct Links</span>
            </div>
            <div className="p-4 space-y-4 flex-1">
              {[
                { initials: "AT", name: "Dr. Aris Thorne", role: "Oncology Specialist", online: true, roleColor: "text-primary" },
                { initials: "EV", name: "Dr. Elena Vance", role: "General Practice", online: false, roleColor: "text-muted-foreground" },
                { initials: "JK", name: "Julian Kord", role: "Pharmacy Tech", online: true, roleColor: "text-muted-foreground" },
              ].map((contact) => (
                <div key={contact.initials} className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-muted border border-border flex items-center justify-center text-xs text-secondary-foreground font-medium italic">
                    {contact.initials}
                  </div>
                  <div>
                    <div className="text-sm text-secondary-foreground font-medium">{contact.name}</div>
                    <div className={`text-[10px] ${contact.roleColor}`}>{contact.role}</div>
                  </div>
                  <div className={`ml-auto size-2 rounded-full ${contact.online ? "bg-success" : "bg-muted-foreground/50"}`} />
                </div>
              ))}
            </div>
            <div className="p-4 bg-muted border-t border-border">
              <span className="text-[10px] font-bold text-secondary-foreground uppercase tracking-tighter flex items-center justify-between">
                Directory & Comms <span>→</span>
              </span>
            </div>
          </div>
        </div>

        {/* Footer telemetry */}
        <div className="mt-12 flex flex-col md:flex-row justify-between items-start md:items-center py-6 border-t border-border/50">
          <div className="flex gap-8 items-center text-[10px] font-mono text-muted-foreground/50">
            <span>Uptime: 99.9992%</span>
            <span>Protocol: AES-256</span>
          </div>
          <div className="mt-4 md:mt-0 text-[10px] font-bold text-muted-foreground/50 uppercase tracking-widest">
            © 2026 Lumina Operational Systems
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
