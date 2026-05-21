import { useBookingStore } from "../store/booking";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { FBOCombo } from "../data/movies";
import { Minus, Plus, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const SNACK_MENU: FBOCombo[] = [
  { id: "c1", name: "CLASSIC", description: "Regular Popcorn + Regular Drink", price: 8, quantity: 0 },
  { id: "c2", name: "NACHOS SET", description: "Cheese Nachos + Regular Drink", price: 10, quantity: 0 },
  { id: "c3", name: "PREMIUM BUCKET", description: "Large Truffle Popcorn + 2 Drinks", price: 14, quantity: 0 },
  { id: "c4", name: "DATE NIGHT", description: "Large Popcorn, 2 Drinks, Hot Dog", price: 22, quantity: 0 },
];

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { selectedMovie, selectedShowtime, selectedSeats, fboCombos, addCombo, removeCombo, clearBooking } = useBookingStore();
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (!selectedMovie || !selectedShowtime || selectedSeats.length === 0) {
      if (!isSuccess) setLocation("/");
    }
  }, [selectedMovie, selectedShowtime, selectedSeats, setLocation, isSuccess]);

  if (!selectedMovie || !selectedShowtime) return null;

  const ticketsPrice = selectedSeats.length * selectedShowtime.price;
  const snacksPrice = fboCombos.reduce((acc, c) => acc + (c.price * c.quantity), 0);
  const fee = 1.50 * selectedSeats.length;
  const total = ticketsPrice + snacksPrice + fee;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  const handleDone = () => {
    clearBooking();
    setLocation("/profile");
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#0f0f0f] text-white">
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto w-full p-4 py-8 md:py-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        <div className="lg:col-span-2 space-y-8">
          {/* Movie Summary Card */}
          <div className="bg-[#1a1a2e] rounded-xl border border-white/5 overflow-hidden">
            <div className="flex flex-col sm:flex-row gap-6 p-6">
              <img src={selectedMovie.posterUrl} alt="Poster" className="w-32 h-48 object-cover rounded-lg shadow-lg" />
              <div className="flex flex-col justify-center">
                <h2 className="font-display font-bold text-3xl tracking-tighter mb-2">{selectedMovie.title}</h2>
                <div className="flex flex-col gap-2 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <span className="bg-[#1e88e5]/20 text-[#42a5f5] px-2 py-0.5 rounded text-xs font-bold uppercase">{selectedShowtime.format}</span>
                    <span>{selectedShowtime.date} • {selectedShowtime.time}</span>
                  </div>
                  <span>{selectedShowtime.hallName}</span>
                  <div className="mt-2 text-white font-medium">
                    <span className="text-gray-400 mr-2">Seats:</span> {selectedSeats.join(", ")}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* F&B Section */}
          <div className="bg-[#1a1a2e] rounded-xl border border-white/5 p-6">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <div className="w-1 h-5 bg-[#1e88e5] rounded-full"></div>
              Add Snacks
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SNACK_MENU.map(snack => {
                const inCart = fboCombos.find(c => c.id === snack.id);
                const qty = inCart ? inCart.quantity : 0;
                return (
                  <div key={snack.id} className="bg-[#16213e] rounded-lg border border-white/5 p-4 flex flex-col justify-between">
                    <div className="mb-4">
                      <div className="font-bold text-sm tracking-wide text-white">{snack.name}</div>
                      <div className="text-xs text-gray-400 mt-1 line-clamp-2">{snack.description}</div>
                      <div className="text-[#ffc107] font-bold text-sm mt-3">${snack.price}</div>
                    </div>
                    <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-auto">
                      <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">Quantity</span>
                      <div className="flex items-center gap-3">
                        <button 
                          disabled={qty === 0}
                          onClick={() => removeCombo(snack.id)}
                          className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 text-white disabled:opacity-30 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-display font-bold w-4 text-center">{qty}</span>
                        <button 
                          onClick={() => addCombo(snack)}
                          className="w-8 h-8 rounded-full flex items-center justify-center bg-[#1565c0] hover:bg-[#1e88e5] text-white transition-colors shadow-[0_0_10px_rgba(21,101,192,0.4)]"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Payment & Summary */}
        <div className="space-y-6">
          <div className="bg-[#1a1a2e] rounded-xl border border-white/5 p-6">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <div className="w-1 h-5 bg-[#1e88e5] rounded-full"></div>
              Order Summary
            </h3>
            
            <div className="flex flex-col gap-4 text-sm text-gray-300 mb-6">
              <div className="flex justify-between">
                <span>Tickets ({selectedSeats.length})</span>
                <span className="text-white">${ticketsPrice.toFixed(2)}</span>
              </div>
              {snacksPrice > 0 && (
                <div className="flex justify-between">
                  <span>Food & Beverage</span>
                  <span className="text-white">${snacksPrice.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Convenience Fee</span>
                <span className="text-white">${fee.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between items-end border-t border-white/10 pt-4 mb-8">
              <span className="text-gray-400 font-medium">Total Amount</span>
              <span className="text-3xl font-display font-bold text-[#ffc107]">${total.toFixed(2)}</span>
            </div>

            <form onSubmit={handleConfirm} className="flex flex-col gap-4">
              <div>
                <input required type="text" placeholder="Card Number" className="w-full bg-[#16213e] border border-white/10 rounded-md p-3.5 text-sm text-white focus:outline-none focus:border-[#1e88e5] placeholder-gray-500" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input required type="text" placeholder="MM/YY" className="w-full bg-[#16213e] border border-white/10 rounded-md p-3.5 text-sm text-white focus:outline-none focus:border-[#1e88e5] placeholder-gray-500" />
                <input required type="password" placeholder="CVV" maxLength={4} className="w-full bg-[#16213e] border border-white/10 rounded-md p-3.5 text-sm text-white focus:outline-none focus:border-[#1e88e5] placeholder-gray-500" />
              </div>

              <button 
                type="submit"
                className="w-full btn-hs-primary justify-center py-4 mt-4 text-base tracking-wider"
              >
                PAY ${total.toFixed(2)}
              </button>
            </form>
          </div>
        </div>

      </main>

      {/* Success Modal */}
      <AnimatePresence>
        {isSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 bg-[#0f0f0f]/95 flex flex-col items-center justify-center p-4 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-[#1a1a2e] rounded-2xl border border-white/10 p-8 md:p-12 w-full max-w-md flex flex-col items-center text-center shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1565c0] to-[#1e88e5]" />
              
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", damping: 15 }}
              >
                <div className="w-20 h-20 rounded-full bg-[#1565c0]/20 flex items-center justify-center mb-6 relative">
                  <div className="absolute inset-0 rounded-full border-2 border-[#1e88e5] animate-ping opacity-20"></div>
                  <CheckCircle2 className="w-10 h-10 text-[#42a5f5]" />
                </div>
              </motion.div>

              <h2 className="font-display font-bold text-2xl tracking-tighter mb-2 text-white">Booking Confirmed</h2>
              <p className="text-sm font-medium text-[#42a5f5] mb-8 uppercase tracking-widest bg-[#1565c0]/10 px-4 py-1.5 rounded-full">Ref: #CB-8492X</p>
              
              <div className="w-full space-y-3">
                <button onClick={handleDone} className="w-full btn-hs-primary justify-center py-3.5">
                  VIEW TICKETS
                </button>
                <button onClick={handleDone} className="w-full py-3.5 rounded-md border border-white/20 text-white font-semibold hover:bg-white/5 transition-colors text-sm">
                  GO HOME
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
