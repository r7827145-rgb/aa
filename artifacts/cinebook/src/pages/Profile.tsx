import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "wouter";
import { QrCode, Download, RotateCcw } from "lucide-react";
import { movies } from "../data/movies";

export default function Profile() {
  const movie = movies[0]; // mock a booked movie
  const pastMovie = movies[1];

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#0f0f0f] text-white">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto w-full p-4 py-8 md:py-12">
        
        {/* Profile Header */}
        <div className="bg-[#1a1a2e] rounded-xl border border-white/5 p-8 flex flex-col md:flex-row items-center md:items-start gap-8 mb-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#1565c0] rounded-full blur-[100px] opacity-20 -mr-20 -mt-20 pointer-events-none"></div>
          
          <div className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-tr from-[#1565c0] to-[#1e88e5] p-1 flex-shrink-0">
            <div className="w-full h-full rounded-full bg-[#16213e] flex items-center justify-center text-3xl font-display font-bold text-white">
              AW
            </div>
          </div>
          
          <div className="text-center md:text-left flex-1 z-10">
            <h1 className="font-display font-bold text-3xl tracking-tight mb-2">Alexander Wright</h1>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-6">
              <span className="bg-[#1565c0] text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
                PREMIUM MEMBER
              </span>
              <span className="text-sm text-gray-400">Member since 2024</span>
            </div>
            
            <div className="flex gap-8 justify-center md:justify-start text-sm">
              <div>
                <div className="font-bold text-xl text-white">12</div>
                <div className="text-gray-500 uppercase tracking-wider text-[10px]">Movies Booked</div>
              </div>
              <div>
                <div className="font-bold text-xl text-white">4</div>
                <div className="text-gray-500 uppercase tracking-wider text-[10px]">Reviews</div>
              </div>
              <div>
                <div className="font-bold text-xl text-[#ffc107]">850</div>
                <div className="text-gray-500 uppercase tracking-wider text-[10px]">Points</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="flex gap-8 border-b border-white/10 mb-8">
          <button className="text-[#1e88e5] font-semibold text-sm tracking-wider uppercase border-b-2 border-[#1e88e5] pb-3">Upcoming</button>
          <button className="text-gray-400 hover:text-white transition-colors font-semibold text-sm tracking-wider uppercase border-b-2 border-transparent pb-3">History</button>
          <button className="text-gray-400 hover:text-white transition-colors font-semibold text-sm tracking-wider uppercase border-b-2 border-transparent pb-3">Preferences</button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 flex flex-col gap-6">
            <h2 className="font-display font-bold text-xl text-white">Tickets</h2>
            
            {/* Upcoming Ticket Card */}
            <div className="bg-[#1a1a2e] rounded-xl border border-white/5 overflow-hidden flex flex-col sm:flex-row group hover:border-[#1e88e5]/30 transition-colors">
              <img src={movie.posterUrl} alt="Poster" className="w-full sm:w-40 h-48 sm:h-auto object-cover" />
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-display font-bold text-2xl leading-tight text-white">{movie.title}</h3>
                </div>
                <p className="text-sm text-[#42a5f5] font-medium mb-4">Tomorrow • 14:30 • IMAX</p>
                
                <div className="flex gap-6 mb-6 text-sm text-gray-300">
                  <div>
                    <span className="block text-gray-500 text-[10px] uppercase tracking-wider">Screen</span>
                    <span className="font-semibold">Screen 1</span>
                  </div>
                  <div>
                    <span className="block text-gray-500 text-[10px] uppercase tracking-wider">Seats</span>
                    <span className="font-semibold">F4, F5</span>
                  </div>
                </div>
                
                <div className="mt-auto flex items-center justify-between">
                  <button className="btn-hs-primary px-6 py-2.5 text-sm">
                    VIEW TICKET
                  </button>
                </div>
              </div>
              <div className="hidden sm:flex flex-col items-center justify-center p-6 border-l border-white/5 bg-[#16213e]">
                <div className="w-24 h-24 bg-white rounded-lg p-2 mb-2">
                  <QrCode className="w-full h-full text-black" />
                </div>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest">#CB-8492X</span>
              </div>
            </div>

            {/* Past Booking Card */}
            <div className="bg-[#16213e] rounded-xl border border-white/5 p-4 flex gap-4 opacity-70">
              <img src={pastMovie.posterUrl} alt="Poster" className="w-16 h-24 object-cover rounded-md grayscale" />
              <div className="flex-1 flex flex-col justify-center">
                <h3 className="font-bold text-white text-lg">{pastMovie.title}</h3>
                <p className="text-xs text-gray-400 mt-1">March 12, 2026 • Standard</p>
                <Link href={`/movies/${pastMovie.id}`} className="text-xs text-[#1e88e5] font-semibold uppercase tracking-wider mt-3 flex items-center gap-1 hover:text-white w-max">
                  <RotateCcw className="w-3 h-3" /> Book Again
                </Link>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-[#1a1a2e] rounded-xl border border-white/5 p-6 sticky top-24">
              <h2 className="font-display font-bold text-lg text-white mb-6">Quick Settings</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-xs text-gray-500 font-semibold uppercase tracking-wider mb-3">Favorite Genres</label>
                  <div className="flex flex-wrap gap-2">
                    {["SCI-FI", "ACTION", "DRAMA", "THRILLER"].map(g => (
                      <span key={g} className={`text-xs px-3 py-1.5 rounded-full border cursor-pointer transition-colors ${g === 'SCI-FI' || g === 'THRILLER' ? 'bg-[#1565c0] text-white border-transparent' : 'bg-transparent text-gray-400 border-white/20 hover:border-white/50'}`}>
                        {g}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-500 font-semibold uppercase tracking-wider mb-3">Notifications</label>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <div className="w-10 h-5 bg-[#1565c0] rounded-full relative transition-colors">
                        <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full transition-transform"></div>
                      </div>
                      <span className="text-sm text-gray-300 group-hover:text-white transition-colors">New Releases</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <div className="w-10 h-5 bg-gray-600 rounded-full relative transition-colors">
                        <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform"></div>
                      </div>
                      <span className="text-sm text-gray-300 group-hover:text-white transition-colors">Promotions</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
