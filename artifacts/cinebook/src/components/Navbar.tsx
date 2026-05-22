import { Link, useLocation } from "wouter";
import { Menu, Search, LogIn, LogOut, User, MapPin, ChevronDown } from "lucide-react";
import MobileMenu from "./MobileMenu";
import { useState } from "react";
import { useUser, useClerk, Show } from "@clerk/react";
import { clsx } from "clsx";

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, isLoaded } = useUser();
  const { signOut } = useClerk();
  const [location, setLocation] = useLocation();

  const initials = user
    ? `${user.firstName?.[0] ?? ""}${user.lastName?.[0] ?? ""}`.toUpperCase() || user.emailAddresses[0]?.emailAddress?.[0]?.toUpperCase() || "U"
    : "?";

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-[#1a1a2e] border-b border-white/10 h-16">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center gap-6">
          <Link href="/" className="font-display font-bold text-xl tracking-tighter text-white flex items-center gap-1.5 shrink-0" data-testid="link-home">
            MOVI KOVA
            <div className="w-1.5 h-1.5 rounded-full bg-[#f84464]"></div>
          </Link>

          <button className="hidden lg:flex items-center gap-1.5 text-sm text-white border border-white/15 px-3 py-1.5 rounded cursor-pointer shrink-0">
            <MapPin className="w-3.5 h-3.5 text-[#f84464]" /> 
            Mumbai 
            <ChevronDown className="w-3.5 h-3.5" />
          </button>

          <div className="flex-1 max-w-xl mx-auto hidden md:block relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              placeholder="Search for Movies, Events, Plays, Sports and Activities" 
              className="w-full bg-white/8 border border-white/15 text-sm text-white placeholder-gray-500 rounded-md pl-9 pr-4 py-2 focus:outline-none focus:border-[#f84464] transition-colors" 
            />
          </div>

          <div className="hidden md:flex items-center gap-6 text-[13px] font-semibold tracking-widest uppercase ml-auto">
            <Link href="/" className={clsx("transition-colors", location === "/" ? "bms-tab-active" : "bms-tab")} data-testid="link-nav-movies">MOVIES</Link>
            <Link href="/events" className={clsx("transition-colors", location === "/events" ? "bms-tab-active" : "bms-tab")}>EVENTS</Link>
            <Link href="/plays" className={clsx("transition-colors", location === "/plays" ? "bms-tab-active" : "bms-tab")}>PLAYS</Link>
            <Link href="/sports" className={clsx("transition-colors", location === "/sports" ? "bms-tab-active" : "bms-tab")}>SPORTS</Link>
          </div>

          <div className="hidden md:flex items-center gap-4 shrink-0">
            {!isLoaded ? null : (
              <>
                <Show when="signed-out">
                  <Link href="/sign-in" data-testid="link-sign-in">
                    <button className="flex items-center gap-2 text-sm font-semibold border border-[#f84464] text-[#f84464] hover:bg-[#f84464] hover:text-white px-4 py-1.5 rounded transition-all">
                      <LogIn className="w-4 h-4" />
                      Sign In
                    </button>
                  </Link>
                </Show>
                <Show when="signed-in">
                  <Link href="/profile" data-testid="link-nav-profile">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#c62828] to-[#f84464] flex items-center justify-center text-white text-xs font-bold hover:scale-105 transition-transform cursor-pointer shadow-[0_0_12px_rgba(248,68,100,0.4)]">
                      {initials}
                    </div>
                  </Link>
                  <button
                    data-testid="button-sign-out"
                    onClick={() => signOut({ redirectUrl: basePath || "/" })}
                    className="text-white/50 hover:text-white/80 transition-colors">
                    <LogOut className="w-4 h-4" />
                  </button>
                </Show>
              </>
            )}
          </div>

          {/* Mobile */}
          <div className="flex md:hidden items-center gap-4 ml-auto">
            <button className="text-white/60 hover:text-white transition-colors" data-testid="button-search">
              <Search className="w-5 h-5" />
            </button>
            <Show when="signed-out">
              <Link href="/sign-in" data-testid="link-mobile-sign-in">
                <User className="w-5 h-5 text-white/70" />
              </Link>
            </Show>
            <Show when="signed-in">
              <Link href="/profile">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#c62828] to-[#f84464] flex items-center justify-center text-white text-xs font-bold">
                  {initials}
                </div>
              </Link>
            </Show>
            <button
              className="text-white p-1 -mr-1"
              onClick={() => setMenuOpen(true)}
              data-testid="button-mobile-menu">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>
      <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} />
    </>
  );
}
