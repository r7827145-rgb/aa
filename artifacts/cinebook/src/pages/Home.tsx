import { movies } from "../data/movies";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import AILauncher from "../components/AILauncher";
import Footer from "../components/Footer";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Play, Star } from "lucide-react";

export default function Home() {
  const featured = movies[0];
  const nowShowing = movies.filter(m => m.isNowShowing);
  const comingSoon = movies.filter(m => m.isComingSoon);
  const trending = movies.slice(0, 4);
  const topRated = [...movies].sort((a, b) => b.score - a.score);
  const actionMovies = movies.filter(m => m.genre.includes("ACTION") || m.genre.includes("THRILLER"));

  const titleWords = featured.title.split(" ");

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Navbar />

      <main className="flex-1 pb-16">
        {/* Hero */}
        <div className="relative w-full h-[85vh] bg-[#0f0f0f] overflow-hidden">
          <img 
            src={featured.backdropUrl} 
            alt={featured.title}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 hero-gradient" />
          <div className="absolute inset-0 hero-gradient-bottom" />
          
          <div className="absolute bottom-0 left-0 right-0 p-6 pb-12 md:p-12 max-w-7xl mx-auto">
            <div className="md:w-1/2 w-full">
              <div className="flex flex-wrap items-center gap-3 mb-4 text-xs font-semibold text-white">
                <span className="flex items-center gap-1 text-[#ffc107]">
                  <Star className="w-4 h-4 fill-current" />
                  {(featured.score / 10).toFixed(1)}
                </span>
                <span className="bg-white/20 px-2 py-0.5 rounded">
                  {featured.rating}
                </span>
                <span>{featured.year}</span>
                <span>{featured.duration}M</span>
                <div className="flex gap-2">
                  {featured.genre.map(g => (
                    <span key={g} className="bg-white/10 px-2 py-0.5 rounded">
                      {g}
                    </span>
                  ))}
                </div>
              </div>
              
              <h1 className="text-white font-display font-bold text-4xl md:text-6xl xl:text-7xl tracking-tighter leading-none mb-4 flex flex-wrap gap-2">
                {titleWords.map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 + 0.2 }}
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>
              
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-gray-300 text-sm md:text-base mb-8 max-w-xl line-clamp-2 md:line-clamp-3 leading-relaxed"
              >
                {featured.synopsis}
              </motion.p>
              
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap items-center gap-4"
              >
                <Link 
                  href={`/movies/${featured.id}`}
                  className="btn-hs-primary text-base px-8 py-3.5"
                  data-testid="link-hero-book"
                >
                  <Play className="w-5 h-5 fill-current" />
                  BOOK NOW
                </Link>
                <button className="px-8 py-3.5 rounded-md border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors">
                  MORE INFO
                </button>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto space-y-12 md:space-y-16 -mt-8 relative z-10 px-4">
          
          {/* Now Showing */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="section-title-hs m-0">NOW SHOWING</h2>
              <button className="text-[#1e88e5] text-sm font-semibold hover:text-white transition-colors">See All →</button>
            </div>
            <div className="carousel-scroll flex gap-4 pb-4">
              {nowShowing.map(movie => (
                <div key={movie.id} className="w-[140px] md:w-[160px] flex-shrink-0 scroll-snap-align-start">
                  <MovieCard movie={movie} showPrice={true} />
                </div>
              ))}
            </div>
          </section>

          {/* Trending This Week */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="section-title-hs m-0">TRENDING THIS WEEK</h2>
            </div>
            <div className="carousel-scroll flex gap-4 pb-4">
              {trending.map(movie => (
                <div key={movie.id} className="w-[240px] md:w-[280px] flex-shrink-0 scroll-snap-align-start">
                  <MovieCard movie={movie} variant="landscape" />
                </div>
              ))}
            </div>
          </section>

          {/* Top Rated */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="section-title-hs m-0">TOP RATED</h2>
            </div>
            <div className="carousel-scroll flex gap-4 pb-4">
              {topRated.map(movie => (
                <div key={movie.id} className="w-[140px] md:w-[160px] flex-shrink-0 scroll-snap-align-start">
                  <MovieCard movie={movie} showPrice={true} />
                </div>
              ))}
            </div>
          </section>

          {/* Coming Soon */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="section-title-hs m-0">COMING SOON</h2>
              <button className="text-[#1e88e5] text-sm font-semibold hover:text-white transition-colors">See All →</button>
            </div>
            <div className="carousel-scroll flex gap-4 pb-4">
              {comingSoon.map(movie => (
                <div key={movie.id} className="w-[140px] md:w-[160px] flex-shrink-0 scroll-snap-align-start">
                  <MovieCard movie={movie} showPrice={false} />
                </div>
              ))}
            </div>
          </section>

          {/* Action & Thriller */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="section-title-hs m-0">ACTION & THRILLER</h2>
            </div>
            <div className="carousel-scroll flex gap-4 pb-4">
              {actionMovies.map(movie => (
                <div key={movie.id} className="w-[140px] md:w-[160px] flex-shrink-0 scroll-snap-align-start">
                  <MovieCard movie={movie} showPrice={true} />
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <AILauncher />
      <Footer />
    </div>
  );
}
