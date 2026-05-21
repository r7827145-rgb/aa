import { Showtime } from "../data/movies";
import { clsx } from "clsx";

interface ShowtimePillProps {
  showtime: Showtime;
  selected: boolean;
  onClick: () => void;
}

export default function ShowtimePill({ showtime, selected, onClick }: ShowtimePillProps) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "flex flex-col border border-brand-gray-200 p-3 text-left transition-colors",
        selected ? "bg-black text-white border-brand-orange" : "bg-white hover:bg-gray-50"
      )}
      data-testid={`button-showtime-${showtime.id}`}
    >
      <div className="flex justify-between items-center w-full mb-2">
        <span className="text-xl font-display font-bold tracking-tight">{showtime.time}</span>
        <span className={clsx("text-xs font-semibold", selected ? "text-brand-orange" : "text-brand-orange")}>
          ${showtime.price}
        </span>
      </div>
      <div className="flex justify-between items-center w-full text-[10px] uppercase tracking-widest">
        <span className={clsx(selected ? "text-gray-300" : "text-gray-500")}>{showtime.hallName}</span>
        <span className={clsx("px-1 border", selected ? "border-gray-700" : "border-gray-200")}>{showtime.format}</span>
      </div>
    </button>
  );
}
