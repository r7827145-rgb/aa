import { LayoutDashboard, Film, Ticket, Users, Settings, LogOut } from "lucide-react";
import { Link, useLocation } from "wouter";

interface AdminNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function AdminNav({ activeTab, onTabChange }: AdminNavProps) {
  const [, setLocation] = useLocation();

  const handleExit = () => {
    sessionStorage.removeItem("mk_admin_auth");
    setLocation("/");
  };

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "movies", label: "Movies", icon: Film },
    { id: "bookings", label: "Bookings", icon: Ticket },
    { id: "users", label: "Users", icon: Users },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="w-full md:w-64 bg-[#0f0f1a] border-r border-white/5 flex flex-col h-auto md:h-screen sticky top-0">
      <div className="p-6 flex items-center justify-between md:justify-start gap-4">
        <Link href="/" className="font-display font-bold text-xl tracking-tighter text-white flex items-center gap-1.5" data-testid="link-home">
          MOVI KOVA
        </Link>
        <span className="text-[10px] bg-[#1e88e5]/20 text-[#42a5f5] px-2 py-0.5 rounded-sm font-bold tracking-wider border border-[#1e88e5]/30">ADMIN</span>
      </div>

      <nav className="flex-1 flex md:flex-col gap-1 px-4 overflow-x-auto md:overflow-visible pb-4 md:pb-0">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors whitespace-nowrap md:whitespace-normal
              ${activeTab === item.id 
                ? "bg-[#1565c0]/20 text-[#42a5f5] border border-[#1565c0]/30" 
                : "text-[#9e9e9e] hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            data-testid={`admin-nav-${item.id}`}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 mt-auto hidden md:block">
        <button
          onClick={handleExit}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium text-[#9e9e9e] hover:text-[#e53935] hover:bg-[#e53935]/10 transition-colors"
          data-testid="button-exit-admin"
        >
          <LogOut className="w-4 h-4" />
          Exit Admin
        </button>
      </div>
    </div>
  );
}