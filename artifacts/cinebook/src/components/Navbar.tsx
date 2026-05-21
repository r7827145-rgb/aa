import { Link } from "wouter";
import { Menu, Search, Bell, User } from "lucide-react";
import MobileMenu from "./MobileMenu";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-[#0d1117]/90 backdrop-blur-md h-16">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-12">
            <Link href="/" className="font-display font-bold text-xl tracking-tighter text-white flex items-center gap-1" data-testid="link-home">
              CINEBOOK
              <div className="w-1.5 h-1.5 rounded-full bg-[#1565c0]"></div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8 text-[13px] font-semibold tracking-widest text-white uppercase">
              <Link href="/" className="hover:text-[#1e88e5] transition-colors border-b-2 border-transparent hover:border-[#1e88e5] py-5" data-testid="link-nav-home">HOME</Link>
              <Link href="/" className="hover:text-[#1e88e5] transition-colors border-b-2 border-transparent hover:border-[#1e88e5] py-5" data-testid="link-nav-movies">MOVIES</Link>
              <Link href="/" className="hover:text-[#1e88e5] transition-colors border-b-2 border-transparent hover:border-[#1e88e5] py-5" data-testid="link-nav-sports">SPORTS</Link>
              <Link href="/" className="hover:text-[#1e88e5] transition-colors border-b-2 border-transparent hover:border-[#1e88e5] py-5" data-testid="link-nav-coming-soon">COMING SOON</Link>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <button className="text-white hover:text-[#1e88e5] transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="text-white hover:text-[#1e88e5] transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <Link href="/profile" data-testid="link-nav-profile">
              <div className="w-8 h-8 rounded-full bg-[#1565c0] flex items-center justify-center text-white text-xs font-bold hover:scale-105 transition-transform cursor-pointer">
                JD
              </div>
            </Link>
          </div>

          {/* Mobile Nav */}
          <div className="flex md:hidden items-center gap-4">
            <button className="text-white">
              <Search className="w-5 h-5" />
            </button>
            <button 
              className="text-white p-2 -mr-2" 
              onClick={() => setMenuOpen(true)}
              data-testid="button-mobile-menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>
      <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} />
    </>
  );
}
