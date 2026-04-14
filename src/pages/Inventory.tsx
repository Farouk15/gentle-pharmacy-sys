import Navbar from "@/components/Navbar";

const inventory = [
  { name: "Amoxicillin 500mg", batch: "#X99-422", units: 42, max: 500, status: "Low Stock" },
  { name: "Atorvastatin 20mg", batch: "#B21-881", units: 1204, max: 1500, status: "Optimal" },
  { name: "Lisinopril 10mg", batch: "#K44-019", units: 892, max: 1000, status: "Optimal" },
  { name: "Metformin 500mg", batch: "#M12-337", units: 15, max: 800, status: "Critical" },
  { name: "Omeprazole 20mg", batch: "#O77-112", units: 650, max: 700, status: "Optimal" },
  { name: "Sertraline 50mg", batch: "#S44-201", units: 88, max: 400, status: "Low Stock" },
];

const Inventory = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="relative overflow-hidden bg-primary-light/50">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <h1 className="font-heading text-4xl font-extrabold text-foreground tracking-tight mb-2">
            Inventory <span className="text-primary">Catalog</span>
          </h1>
          <p className="text-muted-foreground">Real-time pharmaceutical stock monitoring.</p>
        </div>
      </section>
      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="soft-card overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                <th className="px-6 py-4">Medication</th>
                <th className="px-6 py-4">Batch</th>
                <th className="px-6 py-4">Stock Level</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {inventory.map((item) => {
                const pct = Math.round((item.units / item.max) * 100);
                const color = item.status === "Critical" ? "bg-destructive" : item.status === "Low Stock" ? "bg-warning" : "bg-primary";
                const textColor = item.status === "Critical" ? "text-destructive" : item.status === "Low Stock" ? "text-warning" : "text-primary";
                return (
                  <tr key={item.batch} className="hover:bg-secondary/50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-foreground">{item.name}</td>
                    <td className="px-6 py-4 text-xs text-muted-foreground font-mono">{item.batch}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-1.5 bg-secondary rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
                        </div>
                        <span className="text-xs text-foreground font-mono">{item.units}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-bold uppercase ${textColor}`}>{item.status}</span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-xs font-bold text-primary hover:underline">Reorder</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Inventory;
