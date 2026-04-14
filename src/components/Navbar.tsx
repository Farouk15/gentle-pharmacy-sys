import { Link, useLocation } from "react-router-dom";

const navItems = [
  { label: "Operations", path: "/" },
  { label: "Inventory", path: "/inventory" },
  { label: "Prescriptions", path: "/prescriptions" },
  { label: "Contact", path: "/contact" },
  { label: "About", path: "/about" },
];

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 h-14 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="size-6 bg-primary rounded-sm rotate-45 flex items-center justify-center">
              <div className="size-2 bg-background rounded-full" />
            </div>
            <span className="font-heading font-bold text-secondary-foreground tracking-tighter text-xl">
              LUMINA RX
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`transition-colors ${
                  location.pathname === item.path
                    ? "text-secondary-foreground"
                    : "text-muted-foreground hover:text-secondary-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-muted rounded border border-border">
            <div className="size-1.5 rounded-full bg-success animate-pulse-glow" />
            <span className="text-[10px] uppercase tracking-widest font-bold text-secondary-foreground">
              System Online
            </span>
          </div>
          <div className="size-8 rounded-full bg-muted border border-border flex items-center justify-center text-[10px] font-bold text-secondary-foreground">
            PH
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
