import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";

export default function AdminLogin() {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const [, setLocation] = useLocation();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === "admin123") {
      sessionStorage.setItem("mk_admin_auth", "1");
      setLocation("/admin/dashboard");
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-4">
      <motion.div 
        className="w-full max-w-sm glass-card p-8 rounded-2xl border border-white/5"
        animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        <div className="text-center mb-8">
          <div className="font-display font-bold text-2xl text-white mb-2 tracking-tighter flex items-center justify-center gap-2">
            MOVI KOVA
            <div className="w-1.5 h-1.5 rounded-full bg-[#1565c0]"></div>
          </div>
          <h1 className="text-lg font-semibold text-white/90">ADMIN ACCESS</h1>
          <p className="text-sm text-[#9e9e9e] mt-1">Enter admin PIN to continue</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              maxLength={8}
              placeholder="••••••••"
              className={`w-full bg-white/[0.03] border ${error ? 'border-[#e53935]' : 'border-white/10'} rounded-lg px-4 py-4 text-center text-2xl tracking-[0.5em] text-white focus:outline-none focus:border-[#1e88e5] transition-colors placeholder:tracking-normal placeholder:text-white/20`}
              data-testid="input-admin-pin"
            />
            {error && (
              <p className="text-[#e53935] text-sm text-center mt-2 font-medium">Incorrect PIN</p>
            )}
          </div>
          
          <button
            type="submit"
            className="w-full btn-hs-primary py-3 justify-center text-sm tracking-wider uppercase"
            data-testid="button-admin-login"
          >
            Access Panel
          </button>
        </form>
      </motion.div>
    </div>
  );
}