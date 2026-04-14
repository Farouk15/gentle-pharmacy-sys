import Navbar from "@/components/Navbar";

const prescriptions = [
  { id: "#RX-8842", patient: "Marcus Holloway", med: "Atorvastatin 20mg", qty: "90 CT", status: "Verifying", clinician: "Dr. Thorne", time: "1:42" },
  { id: "#RX-8841", patient: "Sarah Chen", med: "Lisinopril 10mg", qty: "30 CT", status: "Dispensing", clinician: "Dr. Vance", time: "3:15" },
  { id: "#RX-8840", patient: "Julian Varas", med: "Metformin 500mg", qty: "180 CT", status: "Ready", clinician: "Dr. Thorne", time: "—" },
  { id: "#RX-8839", patient: "Evelyn Moore", med: "Omeprazole 20mg", qty: "60 CT", status: "Completed", clinician: "Dr. Patel", time: "—" },
  { id: "#RX-8838", patient: "Arthur Blake", med: "Sertraline 50mg", qty: "30 CT", status: "Completed", clinician: "Dr. Vance", time: "—" },
];

const statusStyles: Record<string, string> = {
  Verifying: "text-primary bg-primary/10",
  Dispensing: "text-warning bg-warning/10",
  Ready: "text-success bg-success/10",
  Completed: "text-muted-foreground bg-muted",
};

const Prescriptions = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h1 className="font-heading text-4xl font-light text-secondary-foreground tracking-tight mb-2">
              Prescription <span className="text-primary font-medium">Stream</span>
            </h1>
            <p className="text-muted-foreground">Live processing pipeline for all active and completed prescriptions.</p>
          </div>
          <button className="px-6 py-3 bg-secondary-foreground text-background font-bold text-sm rounded-sm hover:bg-primary transition-all">
            NEW RX
          </button>
        </div>

        <div className="space-y-3">
          {prescriptions.map((rx) => (
            <div key={rx.id} className="glass-panel rounded-sm p-5 flex items-center justify-between hover:border-primary/30 transition-all group">
              <div className="flex items-center gap-6">
                <span className="font-mono text-xs text-muted-foreground w-20">{rx.id}</span>
                <div>
                  <div className="text-sm text-secondary-foreground font-medium">{rx.patient}</div>
                  <div className="text-[10px] text-muted-foreground">{rx.med} • {rx.qty}</div>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <div className="text-right hidden sm:block">
                  <div className="text-[10px] text-muted-foreground uppercase font-bold">Clinician</div>
                  <div className="text-xs text-secondary-foreground">{rx.clinician}</div>
                </div>
                {rx.time !== "—" && (
                  <span className="text-xs font-mono text-muted-foreground">{rx.time}s</span>
                )}
                <span className={`text-[10px] font-bold uppercase px-3 py-1 rounded-full ${statusStyles[rx.status]}`}>
                  {rx.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Prescriptions;
