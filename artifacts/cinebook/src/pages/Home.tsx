import { movies } from "../data/movies";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import AILauncher from "../components/AILauncher";
import Footer from "../components/Footer";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useState } from "react";
import { clsx } from "clsx";

export default function Home() {
  const featured = movies[0];
  const nowShowing = movies.filter(m => m.isNowShowing);
  const comingSoon = movies.filter(m => m.isComingSoon);
  const trending = movies.slice(0, 4);
  const topRated = [...movies].sort((a, b) => b.score - a.score);
  
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const categories = ["ALL", "ACTION", "SCI-FI", "DRAMA", "THRILLER", "ROMANCE"];

  const filteredMovies = activeCategory === "ALL"
    ? nowShowing
    : nowShowing.filter(m => m.genre.some(g => g.toUpperCase().includes(activeCategory)));

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#0f0f0f]">
      <Navbar />

      <main className="flex-1 pb-16 pt-16">
        {/* Featured Banner */}
        <div className="relative w-full h-[260px] md:h-[380px] overflow-hidden bg-[#0f0f0f]">
          <img src={featured.backdropUrl} className="w-full h-full object-cover object-top opacity-70" alt={featured.title} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to right, #0f0f0f 40%, transparent 100%), linear-gradient(to top, #0f0f0f 0%, transparent 60%)" }} />
          <div className="absolute bottom-0 left-0 p-6 md:p-10 z-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="bms-rating">★ {(featured.score/10).toFixed(1)}</span>
              <span className="bms-chip">{featured.rating}</span>
              {featured.genre.map(g => <span key={g} className="bms-chip">{g}</span>)}
            </div>
            <h1 className="text-white font-display font-bold text-3xl md:text-5xl tracking-tight mb-4 max-w-2xl">{featured.title}</h1>
            <Link href={`/movies/${featured.id}`} className="btn-hs-primary px-6 py-2.5 text-sm" data-testid="link-hero-book">Book Now</Link>
          </div>
        </div>

        {/* Category filter tabs */}
        <div className="sticky top-16 z-40 bg-[#0f0f0f]/95 backdrop-blur border-b border-white/8 mb-8">
          <div className="max-w-7xl mx-auto px-4 flex gap-6 overflow-x-auto carousel-scroll py-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={clsx("text-sm whitespace-nowrap pb-1", activeCategory === cat ? "bms-tab-active" : "bms-tab")}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto space-y-12 relative z-10 px-4">
          
          {/* Now Showing */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="section-title-hs m-0">NOW SHOWING</h2>
              <button className="text-[#f84464] text-sm font-semibold hover:text-white transition-colors">See All →</button>
            </div>
            <div className="carousel-scroll flex gap-4 pb-4">
              {filteredMovies.map(movie => (
                <div key={movie.id} className="w-[140px] md:w-[160px] flex-shrink-0 scroll-snap-align-start">
                  <MovieCard movie={movie} showPrice={true} />
                </div>
              ))}
              {filteredMovies.length === 0 && (
                <div className="text-gray-500 py-8 text-center w-full text-sm">
                  No movies found in this category.
                </div>
              )}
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
              <button className="text-[#f84464] text-sm font-semibold hover:text-white transition-colors">See All →</button>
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
              <button className="text-[#f84464] text-sm font-semibold hover:text-white transition-colors">See All →</button>
            </div>
            <div className="carousel-scroll flex gap-4 pb-4">
              {comingSoon.map(movie => (
                <div key={movie.id} className="w-[140px] md:w-[160px] flex-shrink-0 scroll-snap-align-start">
                  <MovieCard movie={movie} showPrice={false} />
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
