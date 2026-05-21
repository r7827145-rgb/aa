import { useBookingStore } from "../store/booking";
import { useLocation, Link } from "wouter";
import { useEffect } from "react";
import Navbar from "../components/Navbar";
import SeatMap from "../components/SeatMap";
import StickyCTA from "../components/StickyCTA";
import { ArrowLeft } from "lucide-react";

export default function SeatPicker() {
  const [, setLocation] = useLocation();
  const { selectedMovie, selectedShowtime, selectedSeats, toggleSeat } = useBookingStore();

  useEffect(() => {
    if (!selectedMovie || !selectedShowtime) {
      setLocation("/");
    }
  }, [selectedMovie, selectedShowtime, setLocation]);

  if (!selectedMovie || !selectedShowtime) return null;

  // Mock booked seats deterministically based on showtime ID
  const numId = parseInt(selectedShowtime.id.replace('s', ''));
  const rowLabels = "ABCDEFGH".split("");
  const mockBooked = [
    `${rowLabels[(numId) % 8]}4`,
    `${rowLabels[(numId) % 8]}5`,
    `${rowLabels[(numId + 1) % 8]}6`,
    `${rowLabels[(numId + 1) % 8]}7`,
    `G10`, `G11`, `G12`
  ];

  const handleProceed = () => {
    setLocation("/checkout");
  };

  const totalPrice = selectedSeats.length * selectedShowtime.price;

  return (
    <div className="min-h-[100dvh] flex flex-col bg-white">
      <Navbar />

      {/* Info Strip */}
      <div className="bg-black text-white px-4 py-4 flex items-center justify-between sticky top-16 z-30">
        <div className="flex items-center gap-4">
          <Link href={`/movies/${selectedMovie.id}`} className="text-gray-400 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="font-display font-bold uppercase tracking-tight">{selectedMovie.title}</div>
            <div className="text-[10px] uppercase tracking-widest text-brand-orange mt-1">
              {selectedShowtime.format} · {selectedShowtime.time} · {selectedShowtime.hallName}
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 flex flex-col p-4 md:p-8 overflow-hidden">
        <div className="flex-1 flex items-center justify-center min-h-[400px]">
          <SeatMap 
            selectedSeats={selectedSeats}
            onToggle={toggleSeat}
            bookedSeats={mockBooked}
          />
        </div>

        {/* Summary Strip */}
        <div className="mt-8 border-t border-brand-gray-200 pt-6 pb-24 text-center">
          <div className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">
            {selectedSeats.length} SEATS SELECTED
          </div>
          <div className="font-display font-bold text-3xl">
            ${totalPrice.toFixed(2)}
          </div>
          <div className="text-[10px] uppercase tracking-widest text-gray-400 mt-2 max-w-sm mx-auto">
            {selectedSeats.join(", ")}
          </div>
        </div>
      </main>

      <StickyCTA 
        show={true}
        disabled={selectedSeats.length === 0}
        text="PROCEED TO CHECKOUT →" 
        onClick={handleProceed} 
      />
    </div>
  );
}
