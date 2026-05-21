import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center justify-center gap-6">
        <div className="font-display font-bold text-2xl tracking-tighter">CINEBOOK</div>
        <div className="flex gap-6 text-[10px] uppercase tracking-widest text-gray-500">
          <Link href="/" className="hover:text-white transition-colors">ABOUT</Link>
          <Link href="/" className="hover:text-white transition-colors">TERMS</Link>
          <Link href="/" className="hover:text-white transition-colors">PRIVACY</Link>
        </div>
      </div>
    </footer>
  );
}
