import { Link, useLocation } from "wouter";
import { Menu, Search, LogIn, LogOut, User } from "lucide-react";
import MobileMenu from "./MobileMenu";
import { useState } from "react";
import { useUser, useClerk, Show } from "@clerk/react";

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, isLoaded } = useUser();
  const { signOut } = useClerk();
  const [, setLocation] = useLocation();

  const initials = user
    ? `${user.firstName?.[0] ?? ""}${user.lastName?.[0] ?? ""}`.toUpperCase() || user.emailAddresses[0]?.emailAddress?.[0]?.toUpperCase() || "U"
    : "?";

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 w-full glass-navbar h-16">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-10">
            <Link href="/" className="font-display font-bold text-xl tracking-tighter text-white flex items-center gap-1.5" data-testid="link-home">
              MOVI KOVA
              <div className="w-1.5 h-1.5 rounded-full bg-[#1565c0]"></div>
            </Link>

            <div className="hidden md:flex items-center gap-7 text-[13px] font-semibold tracking-widest text-white uppercase">
              <Link href="/" className="hover:text-[#1e88e5] transition-colors border-b-2 border-transparent hover:border-[#1e88e5] py-5" data-testid="link-nav-home">HOME</Link>
              <Link href="/" className="hover:text-[#1e88e5] transition-colors border-b-2 border-transparent hover:border-[#1e88e5] py-5" data-testid="link-nav-movies">MOVIES</Link>
              <Link href="/" className="hover:text-[#1e88e5] transition-colors border-b-2 border-transparent hover:border-[#1e88e5] py-5" data-testid="link-nav-coming-soon">COMING SOON</Link>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-5">
            <button className="text-white/60 hover:text-white transition-colors" data-testid="button-search">
              <Search className="w-5 h-5" />
            </button>

            {!isLoaded ? null : (
              <>
                <Show when="signed-out">
                  <Link href="/sign-in" data-testid="link-sign-in">
                    <button className="flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white border border-white/15 px-4 py-1.5 rounded-md hover:border-[#1e88e5] transition-all">
                      <LogIn className="w-4 h-4" />
                      Sign In
                    </button>
                  </Link>
                </Show>
                <Show when="signed-in">
                  <Link href="/profile" data-testid="link-nav-profile">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1565c0] to-[#1e88e5] flex items-center justify-center text-white text-xs font-bold hover:scale-105 transition-transform cursor-pointer shadow-[0_0_12px_rgba(21,101,192,0.4)]">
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
          <div className="flex md:hidden items-center gap-4">
            <Show when="signed-out">
              <Link href="/sign-in" data-testid="link-mobile-sign-in">
                <User className="w-5 h-5 text-white/70" />
              </Link>
            </Show>
            <Show when="signed-in">
              <Link href="/profile">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1565c0] to-[#1e88e5] flex items-center justify-center text-white text-xs font-bold">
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
