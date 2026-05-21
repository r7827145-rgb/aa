import { useParams, useLocation } from "wouter";
import { movies, Showtime } from "../data/movies";
import { useBookingStore } from "../store/booking";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ShowtimePill from "../components/ShowtimePill";
import StickyCTA from "../components/StickyCTA";
import { useState, useEffect } from "react";
import { Play } from "lucide-react";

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

  if (!movie) return <div className="p-8 text-center">Movie not found</div>;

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
    <div className="min-h-[100dvh] flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 pb-32">
        {/* Backdrop */}
        <div className="relative h-[50vh] w-full bg-black">
          <img src={movie.backdropUrl} alt={movie.title} className="w-full h-full object-cover opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 -mt-32 relative z-10">
          <div className="flex gap-2 mb-4">
            <span className="text-[10px] font-bold tracking-widest bg-black text-white px-2 py-1 uppercase">{movie.rating}</span>
            {movie.genre.map(g => (
              <span key={g} className="text-[10px] font-bold tracking-widest text-black border border-black/10 px-2 py-1 uppercase bg-white/80 backdrop-blur-sm">
                {g}
              </span>
            ))}
          </div>

          <h1 className="font-display font-bold text-4xl md:text-6xl tracking-tighter mb-4">{movie.title}</h1>
          
          <div className="flex flex-wrap items-center gap-4 text-[10px] uppercase tracking-widest text-gray-500 mb-8">
            <span>{movie.director}</span>
            <span>·</span>
            <span>{movie.year}</span>
            <span>·</span>
            <span>{movie.duration} MIN</span>
          </div>

          <div className="flex gap-8 mb-12">
            <div className="flex-1 max-w-2xl">
              <p className="text-gray-700 leading-relaxed mb-6">{movie.synopsis}</p>
              <button className="flex items-center gap-2 border border-black px-6 py-3 font-display uppercase text-sm font-bold tracking-widest hover:bg-black hover:text-white transition-colors">
                <Play className="w-4 h-4 fill-current" />
                WATCH TRAILER
              </button>
            </div>
            
            <div className="hidden md:flex flex-col gap-2 min-w-[120px]">
              <span className="text-[10px] uppercase tracking-widest text-gray-500">AUDIENCE SCORE</span>
              <div className="text-4xl font-display font-bold text-brand-orange">{movie.score}</div>
              <div className="w-full h-1 bg-gray-100">
                <div className="h-full bg-brand-orange" style={{ width: `${movie.score}%` }}></div>
              </div>
            </div>
          </div>

          {/* Cast */}
          <div className="mb-16">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">CAST</h3>
            <div className="flex overflow-x-auto gap-6 pb-4 snap-x">
              {movie.cast.map(person => (
                <div key={person.name} className="flex flex-col gap-2 min-w-[100px] snap-start">
                  <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-100 border border-brand-gray-200">
                    <img src={`https://picsum.photos/seed/${person.name.replace(/\s/g, '')}/100/100`} alt={person.name} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{person.name}</div>
                    <div className="text-[10px] uppercase tracking-widest text-gray-500 truncate">{person.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Showtimes */}
          {movie.isNowShowing && (
            <div className="border border-brand-gray-200 bg-gray-50 p-6 md:p-8">
              <div className="bg-black text-white px-4 py-2 inline-block font-display font-bold uppercase tracking-widest mb-6 -ml-8">
                SELECT SHOWTIME
              </div>

              <div className="flex gap-2 mb-6 border-b border-brand-gray-200 pb-4">
                {dates.map((date, idx) => (
                  <button
                    key={date}
                    onClick={() => setActiveDate(date)}
                    className={`px-4 py-2 text-xs font-bold uppercase tracking-widest ${activeDate === date ? 'bg-black text-white' : 'text-gray-500 hover:bg-gray-200'}`}
                  >
                    {idx === 0 ? 'TODAY' : idx === 1 ? 'TOMORROW' : date}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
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
        text="SELECT SEATS →" 
        onClick={handleProceed} 
      />
      <Footer />
    </div>
  );
}
