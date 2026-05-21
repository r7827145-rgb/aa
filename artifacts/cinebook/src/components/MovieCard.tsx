import { Link } from "wouter";
import { motion } from "framer-motion";
import { Movie } from "../data/movies";
import { Star } from "lucide-react";
import { clsx } from "clsx";

interface MovieCardProps {
  movie: Movie;
  showPrice?: boolean;
  variant?: "portrait" | "landscape";
}

export default function MovieCard({ movie, showPrice = true, variant = "portrait" }: MovieCardProps) {
  const isLandscape = variant === "landscape";

  return (
    <Link href={`/movies/${movie.id}`} data-testid={`link-movie-${movie.id}`}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        className="group cursor-pointer flex flex-col relative movie-card-hs rounded-lg bg-[#1a1a2e]"
      >
        <div className={clsx(
          "relative overflow-hidden rounded-lg",
          isLandscape ? "aspect-video" : "aspect-[2/3]"
        )}>
          <img 
            src={isLandscape ? movie.backdropUrl : movie.posterUrl} 
            alt={movie.title} 
            className="w-full h-full object-cover"
            loading="lazy"
          />
          
          {/* Score Badge */}
          <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded flex items-center gap-1">
            <Star className="w-3 h-3 text-[#ffc107] fill-current" />
            <span className="text-[11px] font-bold text-white">{(movie.score / 10).toFixed(1)}</span>
          </div>

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1565c0]/90 via-[#1565c0]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
            <div className="text-white font-bold text-sm tracking-wider uppercase flex items-center gap-2">
              BOOK NOW <span className="text-lg leading-none">→</span>
            </div>
          </div>
          
          {/* Default Gradient for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-100 group-hover:opacity-0 transition-opacity duration-300" />

          {/* Always visible text */}
          <div className="absolute bottom-0 left-0 right-0 p-3 opacity-100 group-hover:opacity-0 transition-opacity duration-300">
            <h3 className="font-display font-bold text-white text-[13px] leading-tight truncate drop-shadow-md">
              {movie.title}
            </h3>
            <div className="flex justify-between items-center mt-1">
              <span className="text-[10px] uppercase text-gray-300 font-semibold tracking-wider">
                {movie.genre[0]}
              </span>
              {showPrice && movie.showtimes.length > 0 && (
                <span className="text-[10px] text-white/80 font-semibold">
                  From ${Math.min(...movie.showtimes.map(s => s.price))}
                </span>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
