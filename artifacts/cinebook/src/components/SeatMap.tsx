import { motion } from "framer-motion";
import { clsx } from "clsx";

interface SeatMapProps {
  selectedSeats: string[];
  onToggle: (id: string) => void;
  rows?: number;
  cols?: number;
  bookedSeats: string[];
}

export default function SeatMap({ selectedSeats, onToggle, rows = 8, cols = 12, bookedSeats }: SeatMapProps) {
  const rowLabels = "ABCDEFGH".split("");

  return (
    <div className="w-full flex flex-col items-center">
      {/* Screen Indicator */}
      <div className="w-full max-w-[80%] mx-auto mb-12">
        <div className="h-1 bg-gray-200 w-full rounded-[50%] mb-2 opacity-50"></div>
        <div className="text-[10px] uppercase tracking-[0.2em] text-center text-gray-400 font-bold">SCREEN</div>
      </div>

      <div className="overflow-x-auto w-full pb-4">
        <div className="min-w-max mx-auto flex flex-col gap-3 px-4">
          {rowLabels.slice(0, rows).map((row) => (
            <div key={row} className="flex items-center gap-3">
              <div className="w-4 text-[10px] font-bold text-gray-400">{row}</div>
              <div className="flex gap-2">
                {Array.from({ length: cols }).map((_, i) => {
                  const id = `${row}${i + 1}`;
                  const isBooked = bookedSeats.includes(id);
                  const isSelected = selectedSeats.includes(id);

                  // Create aisles
                  if (i === 2 || i === 9) {
                    return (
                      <div key={id} className="flex gap-2 ml-4">
                        <Seat 
                          id={id} 
                          isBooked={isBooked} 
                          isSelected={isSelected} 
                          onToggle={() => onToggle(id)} 
                        />
                      </div>
                    );
                  }

                  return (
                    <Seat 
                      key={id} 
                      id={id} 
                      isBooked={isBooked} 
                      isSelected={isSelected} 
                      onToggle={() => onToggle(id)} 
                    />
                  );
                })}
              </div>
              <div className="w-4 text-[10px] font-bold text-gray-400 text-right">{row}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-6 mt-8 text-[10px] uppercase tracking-widest text-gray-500">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full border border-gray-300"></div>
          <span>AVAILABLE</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-brand-orange flex items-center justify-center">
            <div className="w-1 h-1 bg-white rounded-full"></div>
          </div>
          <span>SELECTED</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
          <span>BOOKED</span>
        </div>
      </div>
    </div>
  );
}

function Seat({ id, isBooked, isSelected, onToggle }: { id: string, isBooked: boolean, isSelected: boolean, onToggle: () => void }) {
  return (
    <motion.button
      whileTap={!isBooked ? { scale: 0.8 } : undefined}
      onClick={!isBooked ? onToggle : undefined}
      disabled={isBooked}
      className={clsx(
        "w-8 h-8 rounded-full flex items-center justify-center transition-colors",
        isBooked && "bg-gray-300 cursor-not-allowed",
        isSelected && "bg-brand-orange",
        !isBooked && !isSelected && "border border-gray-300 hover:border-black bg-white"
      )}
      data-testid={`button-seat-${id}`}
    >
      {isSelected && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
    </motion.button>
  );
}
