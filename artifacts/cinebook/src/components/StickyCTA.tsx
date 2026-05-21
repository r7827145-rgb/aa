import { motion, AnimatePresence } from "framer-motion";

interface StickyCTAProps {
  show: boolean;
  text: string;
  onClick: () => void;
  disabled?: boolean;
}

export default function StickyCTA({ show, text, onClick, disabled = false }: StickyCTAProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 pb-safe-area bg-gradient-to-t from-white via-white to-transparent pt-12"
        >
          <div className="max-w-md mx-auto">
            <button
              onClick={onClick}
              disabled={disabled}
              className="w-full bg-brand-orange text-white font-display font-bold uppercase tracking-widest py-4 flex items-center justify-center gap-2 hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              data-testid="button-sticky-cta"
            >
              {text}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
