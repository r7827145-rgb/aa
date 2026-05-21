import { Sparkles } from "lucide-react";
import { useState } from "react";
import AIChatPanel from "./AIChatPanel";

export default function AILauncher() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-24 right-4 md:bottom-8 md:right-8 z-40 group">
        <button
          onClick={() => setOpen(true)}
          className="w-14 h-14 rounded-full flex items-center justify-center relative overflow-hidden hover:scale-105 transition-transform"
          style={{ background: 'linear-gradient(135deg, #1565c0, #1e88e5)' }}
          data-testid="button-ai-launcher"
        >
          {/* Pulsing glow */}
          <div className="absolute inset-0 rounded-full animate-ping opacity-30 bg-white"></div>
          <Sparkles className="w-6 h-6 text-white relative z-10" />
        </button>
      </div>
      <AIChatPanel open={open} onOpenChange={setOpen} />
    </>
  );
}
