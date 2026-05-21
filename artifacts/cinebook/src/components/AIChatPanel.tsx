import { Sheet, SheetContent } from "@/components/ui/sheet";
import { useState, useRef, useEffect } from "react";
import { getAiReply } from "../data/aiReplies";
import { Send } from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
}

interface AIChatPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AIChatPanel({ open, onOpenChange }: AIChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: "I'm your cinematic concierge. How can I help you find the perfect movie today?", sender: 'ai' }
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), text: input.trim(), sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      const reply = getAiReply(userMsg.text);
      const aiMsg: Message = { id: (Date.now() + 1).toString(), text: reply, sender: 'ai' };
      setMessages(prev => [...prev, aiMsg]);
    }, 600);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-md p-0 flex flex-col bg-[#0d1117] border-l border-white/10 text-white">
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-[#16213e]">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-[#1e88e5] shadow-[0_0_8px_#1e88e5]"></div>
            <h2 className="font-display font-bold tracking-wider uppercase text-sm">AI CONCIERGE</h2>
          </div>
          <span className="text-[10px] bg-white/10 px-2 py-1 rounded font-semibold text-gray-300">ONLINE</span>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed ${
                msg.sender === 'user' 
                  ? 'bg-gradient-to-br from-[#1565c0] to-[#1e88e5] text-white self-end rounded-tr-sm' 
                  : 'bg-[#1a1a2e] text-gray-200 self-start border border-white/5 rounded-tl-sm'
              }`}
            >
              {msg.text}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <div className="p-4 border-t border-white/10 bg-[#16213e]">
          <form onSubmit={handleSend} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask for recommendations..."
              className="flex-1 bg-[#0f0f0f] border border-white/10 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:border-[#1e88e5] text-white placeholder-gray-500 transition-colors"
              data-testid="input-ai-chat"
            />
            <button 
              type="submit" 
              className="w-10 h-10 rounded-full bg-[#1565c0] flex items-center justify-center text-white hover:bg-[#1e88e5] transition-colors flex-shrink-0"
              data-testid="button-ai-send"
            >
              <Send className="w-4 h-4 ml-[-2px]" />
            </button>
          </form>
        </div>
      </SheetContent>
    </Sheet>
  );
}
