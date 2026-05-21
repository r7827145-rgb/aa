import { Link } from "wouter";
import { Menu, User } from "lucide-react";
import MobileMenu from "./MobileMenu";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-40 w-full bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="font-display font-bold text-xl tracking-tighter" data-testid="link-home">
            CINEBOOK
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-widest text-gray-500 uppercase">
            <Link href="/" className="hover:text-black transition-colors" data-testid="link-nav-now-showing">NOW SHOWING</Link>
            <Link href="/" className="hover:text-black transition-colors" data-testid="link-nav-coming-soon">COMING SOON</Link>
            <Link href="/profile" className="flex items-center gap-2 hover:text-black transition-colors" data-testid="link-nav-profile">
              <User className="w-4 h-4" />
              PROFILE
            </Link>
          </div>

          {/* Mobile Nav */}
          <button 
            className="md:hidden p-2 -mr-2" 
            onClick={() => setMenuOpen(true)}
            data-testid="button-mobile-menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>
      <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} />
    </>
  );
}
