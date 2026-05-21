import { useBookingStore } from "../store/booking";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { FBOCombo } from "../data/movies";
import { Minus, Plus, Calendar, CheckCircle2 } from "lucide-react";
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
    <div className="min-h-[100dvh] flex flex-col bg-gray-50">
      <Navbar />

      <main className="flex-1 max-w-3xl mx-auto w-full p-4 py-8">
        
        <div className="bg-white border border-brand-gray-200 p-6 mb-8">
          <div className="flex gap-6">
            <img src={selectedMovie.posterUrl} alt="Poster" className="w-24 object-cover border border-brand-gray-200" />
            <div>
              <h2 className="font-display font-bold text-2xl tracking-tighter uppercase mb-2">{selectedMovie.title}</h2>
              <div className="flex flex-col gap-1 text-xs uppercase tracking-widest text-gray-500">
                <span>{selectedShowtime.date} · {selectedShowtime.time}</span>
                <span>{selectedShowtime.hallName} · {selectedShowtime.format}</span>
                <span className="text-black font-bold mt-2">SEATS: {selectedSeats.join(", ")}</span>
              </div>
            </div>
          </div>
        </div>

        <h3 className="font-display font-bold tracking-tight uppercase text-lg mb-4">ADD SNACKS</h3>
        <div className="flex flex-col gap-3 mb-10">
          {SNACK_MENU.map(snack => {
            const inCart = fboCombos.find(c => c.id === snack.id);
            const qty = inCart ? inCart.quantity : 0;
            return (
              <div key={snack.id} className="bg-white border border-brand-gray-200 p-4 flex justify-between items-center">
                <div>
                  <div className="font-bold text-sm uppercase tracking-widest">{snack.name}</div>
                  <div className="text-[10px] uppercase text-gray-500 mt-1">{snack.description}</div>
                  <div className="text-brand-orange font-bold text-sm mt-2">${snack.price}</div>
                </div>
                <div className="flex items-center gap-4">
                  <button 
                    disabled={qty === 0}
                    onClick={() => removeCombo(snack.id)}
                    className="w-8 h-8 flex items-center justify-center border border-brand-gray-200 hover:border-black disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-display font-bold w-4 text-center">{qty}</span>
                  <button 
                    onClick={() => addCombo(snack)}
                    className="w-8 h-8 flex items-center justify-center bg-black text-white hover:bg-brand-orange transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-black text-white p-6 mb-8">
          <h3 className="font-display font-bold tracking-tight uppercase mb-6 text-gray-400">ORDER SUMMARY</h3>
          
          <div className="flex flex-col gap-4 text-sm font-semibold uppercase tracking-widest mb-6 border-b border-gray-800 pb-6">
            <div className="flex justify-between">
              <span>{selectedSeats.length}X TICKET</span>
              <span>${ticketsPrice.toFixed(2)}</span>
            </div>
            {snacksPrice > 0 && (
              <div className="flex justify-between">
                <span>F&B</span>
                <span>${snacksPrice.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-gray-500">
              <span>FEE</span>
              <span>${fee.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex justify-between text-xl font-display font-bold text-brand-orange">
            <span>TOTAL</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        <h3 className="font-display font-bold tracking-tight uppercase text-lg mb-4">PAYMENT DETAILS</h3>
        <form onSubmit={handleConfirm} className="bg-white border border-brand-gray-200 p-6 flex flex-col gap-4 mb-24">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">CARD NUMBER</label>
            <input required type="text" placeholder="**** **** **** 4242" className="w-full border border-brand-gray-200 p-3 text-sm focus:outline-none focus:border-black" />
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">NAME ON CARD</label>
            <input required type="text" placeholder="JOHN DOE" className="w-full border border-brand-gray-200 p-3 text-sm uppercase focus:outline-none focus:border-black" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">EXPIRY</label>
              <input required type="text" placeholder="MM/YY" className="w-full border border-brand-gray-200 p-3 text-sm focus:outline-none focus:border-black" />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">CVV</label>
              <input required type="password" placeholder="***" maxLength={4} className="w-full border border-brand-gray-200 p-3 text-sm focus:outline-none focus:border-black" />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-brand-orange text-white font-display font-bold uppercase tracking-widest py-4 mt-4 hover:bg-orange-600 transition-colors"
          >
            CONFIRM BOOKING →
          </button>
        </form>

      </main>

      {/* Success Modal */}
      <AnimatePresence>
        {isSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white p-8 md:p-12 w-full max-w-md flex flex-col items-center text-center border-t-4 border-brand-orange"
            >
              <CheckCircle2 className="w-16 h-16 text-brand-orange mb-6" />
              <h2 className="font-display font-bold text-3xl uppercase tracking-tighter mb-2">BOOKING CONFIRMED</h2>
              <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-8">BOOKING REF: #CB-8492X</p>
              
              <button onClick={handleDone} className="w-full border border-brand-gray-200 py-4 font-bold text-sm uppercase tracking-widest mb-4 hover:border-black transition-colors flex items-center justify-center gap-2">
                <Calendar className="w-4 h-4" />
                ADD TO CALENDAR
              </button>
              
              <button onClick={handleDone} className="w-full bg-black text-white py-4 font-bold text-sm uppercase tracking-widest hover:bg-brand-orange transition-colors">
                VIEW TICKETS
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
