import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Link } from "wouter";

interface MobileMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function MobileMenu({ open, onOpenChange }: MobileMenuProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-sm bg-black text-white p-0 border-l-0">
        <div className="flex flex-col h-full p-8">
          <div className="font-display font-bold text-2xl tracking-tighter mb-12">CINEBOOK</div>
          
          <div className="flex flex-col gap-8 text-2xl font-display uppercase tracking-tight">
            <Link href="/" onClick={() => onOpenChange(false)} className="hover:text-brand-orange transition-colors" data-testid="link-mobile-home">NOW SHOWING</Link>
            <Link href="/" onClick={() => onOpenChange(false)} className="hover:text-brand-orange transition-colors" data-testid="link-mobile-soon">COMING SOON</Link>
            <Link href="/profile" onClick={() => onOpenChange(false)} className="hover:text-brand-orange transition-colors" data-testid="link-mobile-profile">PROFILE</Link>
          </div>
          
          <div className="mt-auto text-xs text-gray-500 uppercase tracking-widest">
            © 2026 CINEBOOK
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
