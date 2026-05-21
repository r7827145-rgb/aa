import { Link } from "wouter";
import { motion } from "framer-motion";
import { Movie } from "../data/movies";

interface MovieCardProps {
  movie: Movie;
  showPrice?: boolean;
}

export default function MovieCard({ movie, showPrice = true }: MovieCardProps) {
  return (
    <Link href={`/movies/${movie.id}`} data-testid={`link-movie-${movie.id}`}>
      <motion.div 
        className="group cursor-pointer flex flex-col gap-3"
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      >
        <div className="relative aspect-[2/3] overflow-hidden bg-gray-100 border border-brand-gray-200">
          <img 
            src={movie.posterUrl} 
            alt={movie.title} 
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {/* Hover overlay button */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="bg-brand-orange text-white px-6 py-3 font-display uppercase font-bold tracking-widest text-sm" data-testid={`button-book-${movie.id}`}>
              BOOK
            </div>
          </div>
        </div>
        
        <div className="flex flex-col gap-1">
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-display font-bold leading-tight truncate">{movie.title}</h3>
            {showPrice && (
              <span className="text-xs font-semibold text-brand-orange whitespace-nowrap">
                FROM ${Math.min(...movie.showtimes.map(s => s.price))}
              </span>
            )}
            {!showPrice && (
              <span className="text-[10px] font-bold tracking-widest bg-gray-100 px-2 py-1 uppercase text-gray-500 whitespace-nowrap">
                SOON
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-gray-500">
            <span>{movie.genre[0]}</span>
            <span>·</span>
            <span>{movie.duration}M</span>
          </div>

          <div className="w-full h-1 bg-gray-100 mt-1">
            <div className="h-full bg-brand-orange" style={{ width: `${movie.score}%` }} />
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
