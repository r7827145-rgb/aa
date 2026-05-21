import { MessageCircle } from "lucide-react";
import { useState } from "react";
import AIChatPanel from "./AIChatPanel";

export default function AILauncher() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-24 right-4 z-40 w-14 h-14 bg-brand-orange rounded-full flex items-center justify-center shadow-none hover:scale-105 transition-transform"
        data-testid="button-ai-launcher"
      >
        <span className="font-display font-bold text-white text-lg">AI</span>
      </button>
      <AIChatPanel open={open} onOpenChange={setOpen} />
    </>
  );
}
