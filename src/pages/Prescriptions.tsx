import Navbar from "@/components/Navbar";

const prescriptions = [
  { id: "#RX-8842", patient: "Marcus Holloway", med: "Atorvastatin 20mg", qty: "90 CT", status: "Verifying", clinician: "Dr. Thorne" },
  { id: "#RX-8841", patient: "Sarah Chen", med: "Lisinopril 10mg", qty: "30 CT", status: "Dispensing", clinician: "Dr. Vance" },
  { id: "#RX-8840", patient: "Julian Varas", med: "Metformin 500mg", qty: "180 CT", status: "Ready", clinician: "Dr. Thorne" },
  { id: "#RX-8839", patient: "Evelyn Moore", med: "Omeprazole 20mg", qty: "60 CT", status: "Completed", clinician: "Dr. Patel" },
];

const statusStyles: Record<string, string> = {
  Verifying: "bg-primary/10 text-primary",
  Dispensing: "bg-warning/10 text-warning",
  Ready: "bg-primary/15 text-primary-dark",
  Completed: "bg-secondary text-muted-foreground",
};

const Prescriptions = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="relative overflow-hidden bg-primary-light/50">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <h1 className="font-heading text-4xl font-extrabold text-foreground tracking-tight mb-2">
            Prescription <span className="text-primary">Stream</span>
          </h1>
          <p className="text-muted-foreground">Live processing pipeline for active prescriptions.</p>
        </div>
      </section>
      <main className="max-w-7xl mx-auto px-6 py-10 space-y-3">
        {prescriptions.map((rx) => (
          <div key={rx.id} className="soft-card p-5 flex items-center justify-between hover:border-primary/40 transition-all">
            <div className="flex items-center gap-5">
              <span className="font-mono text-xs text-muted-foreground w-20">{rx.id}</span>
              <div>
                <div className="text-sm font-medium text-foreground">{rx.patient}</div>
                <div className="text-xs text-muted-foreground">{rx.med} • {rx.qty}</div>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right hidden sm:block">
                <div className="text-[10px] text-muted-foreground uppercase font-semibold">Clinician</div>
                <div className="text-xs text-foreground">{rx.clinician}</div>
              </div>
              <span className={`text-[10px] font-bold uppercase px-3 py-1 rounded-full ${statusStyles[rx.status]}`}>
                {rx.status}
              </span>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
};

export default Prescriptions;
