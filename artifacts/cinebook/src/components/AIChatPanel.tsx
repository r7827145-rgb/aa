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
    { id: '1', text: "I'm your cinematic concierge. How can I help?", sender: 'ai' }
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
      <SheetContent side="right" className="w-full sm:max-w-md p-0 flex flex-col border-l border-brand-gray-200">
        <div className="p-4 bg-black text-white flex items-center justify-between">
          <h2 className="font-display font-bold tracking-tight uppercase">AI CONCIERGE</h2>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-white">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`max-w-[85%] p-3 text-sm ${msg.sender === 'user' ? 'bg-brand-orange text-white self-end' : 'bg-gray-100 text-black self-start border border-brand-gray-200'}`}
            >
              {msg.text}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <div className="p-4 border-t border-brand-gray-200 bg-white">
          <form onSubmit={handleSend} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything..."
              className="flex-1 border border-brand-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-black transition-colors"
              data-testid="input-ai-chat"
            />
            <button 
              type="submit" 
              className="bg-black text-white px-4 py-2 hover:bg-gray-800 transition-colors"
              data-testid="button-ai-send"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </SheetContent>
    </Sheet>
  );
}
