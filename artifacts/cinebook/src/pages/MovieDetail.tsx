import { useParams, useLocation } from "wouter";
import { movies, Showtime } from "../data/movies";
import { useBookingStore } from "../store/booking";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ShowtimePill from "../components/ShowtimePill";
import StickyCTA from "../components/StickyCTA";
import { useState, useEffect } from "react";
import { Play, Share2, Star } from "lucide-react";
import { clsx } from "clsx";

export default function MovieDetail() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const movie = movies.find(m => m.id === id);
  const setMovie = useBookingStore(state => state.setMovie);
  const selectedShowtime = useBookingStore(state => state.selectedShowtime);
  const setShowtime = useBookingStore(state => state.setShowtime);
  
  const [activeDate, setActiveDate] = useState<string>("");

  useEffect(() => {
    if (movie) {
      setMovie(movie);
      if (movie.showtimes.length > 0) {
        setActiveDate(movie.showtimes[0].date);
      }
    }
  }, [movie, setMovie]);

  if (!movie) return <div className="p-8 text-center text-white">Movie not found</div>;

  const dates = Array.from(new Set(movie.showtimes.map(s => s.date))).sort();
  const activeShowtimes = movie.showtimes.filter(s => s.date === activeDate);

  const handleShowtimeSelect = (s: Showtime) => {
    setShowtime(s);
  };

  const handleProceed = () => {
    if (selectedShowtime) {
      setLocation(`/movies/${movie.id}/seats?showtime=${selectedShowtime.id}`);
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#0f0f0f]">
      <Navbar />

      <main className="flex-1 pb-32">
        {/* Hero */}
        <div className="relative h-[60vh] w-full bg-black overflow-hidden">
          <img src={movie.backdropUrl} alt={movie.title} className="w-full h-full object-cover opacity-80" />
          <div className="absolute inset-0 hero-gradient" />
          <div className="absolute inset-0 hero-gradient-bottom" />
          
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 max-w-7xl mx-auto">
            <h1 className="font-display font-bold text-4xl md:text-5xl xl:text-6xl tracking-tighter mb-4 text-white drop-shadow-lg">
              {movie.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-white">
              <span className="bg-white/20 px-2 py-0.5 rounded">{movie.rating}</span>
              <span>{movie.year}</span>
              <span>{movie.duration}M</span>
              <div className="flex gap-2">
                {movie.genre.map(g => (
                  <span key={g} className="bg-white/10 px-2 py-0.5 rounded text-gray-300">
                    {g}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 py-8">
          
          {/* Action Buttons Row */}
          <div className="flex flex-wrap items-center gap-4 mb-12">
            <button className="btn-hs-primary text-base px-8 py-3.5" onClick={() => {
              if (movie.isNowShowing) {
                document.getElementById('showtimes-section')?.scrollIntoView({ behavior: 'smooth' });
              }
            }}>
              <Play className="w-5 h-5 fill-current" />
              {movie.isNowShowing ? 'BOOK NOW' : 'COMING SOON'}
            </button>
            <button className="px-6 py-3.5 rounded-md border border-white/20 text-white font-semibold hover:bg-white/10 transition-colors flex items-center gap-2">
              WATCH TRAILER
            </button>
            <button className="w-12 h-12 rounded-md border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-10">
              {/* Overview */}
              <section>
                <h3 className="text-white font-bold text-lg mb-3">Overview</h3>
                <p className="text-gray-300 leading-relaxed max-w-3xl">
                  {movie.synopsis}
                </p>
                <div className="mt-4 text-sm text-gray-400">
                  <span className="font-semibold text-gray-300">Director:</span> {movie.director}
                </div>
              </section>

              {/* Cast */}
              <section>
                <h3 className="text-white font-bold text-lg mb-4">Cast</h3>
                <div className="carousel-scroll flex gap-6 pb-4">
                  {movie.cast.map(person => (
                    <div key={person.name} className="flex flex-col gap-3 min-w-[90px] scroll-snap-align-start items-center text-center">
                      <div className="w-20 h-20 rounded-full overflow-hidden bg-[#1a1a2e] border-2 border-white/5">
                        <img src={`https://picsum.photos/seed/${person.name.replace(/\s/g, '')}/100/100`} alt={person.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-gray-200">{person.name}</div>
                        <div className="text-[11px] text-gray-500 mt-0.5">{person.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Score & Details */}
            <div className="space-y-8">
              <div className="bg-[#1a1a2e] p-6 rounded-lg border border-white/5 flex items-center gap-6">
                <div className="flex flex-col items-center justify-center">
                  <div className="text-4xl font-display font-bold text-[#ffc107] flex items-center gap-1">
                    {(movie.score / 10).toFixed(1)}
                  </div>
                  <div className="flex items-center mt-1">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} className={clsx("w-4 h-4", star <= movie.score / 20 ? "text-[#ffc107] fill-current" : "text-gray-600")} />
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-white font-bold mb-1">Audience Score</div>
                  <div className="text-xs text-gray-400">Based on thousands of ratings</div>
                </div>
              </div>
              
              <div className="bg-[#1a1a2e] p-6 rounded-lg border border-white/5">
                <h3 className="text-white font-bold mb-4">Details</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Audio</span>
                    <span className="text-white font-medium">English, Spanish</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Subtitles</span>
                    <span className="text-white font-medium">English (CC)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Formats</span>
                    <span className="text-white font-medium">Standard, IMAX, 4DX</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Showtimes */}
          {movie.isNowShowing && (
            <div id="showtimes-section" className="mt-16 pt-12 border-t border-white/10">
              <h2 className="section-title-hs">SELECT SHOWTIME</h2>

              <div className="flex gap-3 mb-8 carousel-scroll pb-2">
                {dates.map((date, idx) => {
                  const isSelected = activeDate === date;
                  return (
                    <button
                      key={date}
                      onClick={() => setActiveDate(date)}
                      className={clsx(
                        "px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors border",
                        isSelected 
                          ? "bg-[#1565c0] text-white border-[#1e88e5]" 
                          : "bg-transparent text-gray-400 border-white/20 hover:border-white/50 hover:text-white"
                      )}
                    >
                      {idx === 0 ? 'TODAY' : idx === 1 ? 'TOMORROW' : date}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {activeShowtimes.map(s => (
                  <ShowtimePill
                    key={s.id}
                    showtime={s}
                    selected={selectedShowtime?.id === s.id}
                    onClick={() => handleShowtimeSelect(s)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <StickyCTA 
        show={selectedShowtime !== null} 
        text="SELECT SEATS" 
        onClick={handleProceed} 
      />
      <Footer />
    </div>
  );
}
