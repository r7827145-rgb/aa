import { movies } from "../data/movies";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import AILauncher from "../components/AILauncher";
import Footer from "../components/Footer";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Home() {
  const featured = movies[0];
  const nowShowing = movies.filter(m => m.isNowShowing);
  const comingSoon = movies.filter(m => m.isComingSoon);

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <div className="relative w-full h-[70vh] md:h-[80vh] bg-black overflow-hidden">
          <img 
            src={featured.backdropUrl} 
            alt={featured.title}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 max-w-7xl mx-auto">
            <div className="flex gap-2 mb-4">
              {featured.genre.map(g => (
                <span key={g} className="text-[10px] font-bold tracking-widest text-white border border-white/30 px-2 py-1 uppercase">
                  {g}
                </span>
              ))}
            </div>
            
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-white font-display font-bold text-4xl md:text-6xl xl:text-8xl tracking-tighter leading-none mb-4"
            >
              {featured.title}
            </motion.h1>
            
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-gray-300 font-light text-lg md:text-xl mb-8 max-w-2xl"
            >
              {featured.tagline}
            </motion.p>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Link 
                href={`/movies/${featured.id}`}
                className="inline-block bg-brand-orange text-white font-display font-bold uppercase tracking-widest px-8 py-4 hover:bg-white hover:text-black transition-colors"
                data-testid="link-hero-book"
              >
                BOOK NOW
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Now Showing */}
        <section className="bg-black text-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-10 tracking-tighter">NOW SHOWING</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8">
              {nowShowing.map(movie => (
                <MovieCard key={movie.id} movie={movie} showPrice={true} />
              ))}
            </div>
          </div>
        </section>

        {/* Coming Soon */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-10 tracking-tighter">COMING SOON</h2>
            <div className="flex overflow-x-auto gap-4 md:gap-8 pb-8 snap-x">
              {comingSoon.map(movie => (
                <div key={movie.id} className="min-w-[200px] md:min-w-[280px] snap-start">
                  <MovieCard movie={movie} showPrice={false} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <AILauncher />
      <Footer />
    </div>
  );
}
