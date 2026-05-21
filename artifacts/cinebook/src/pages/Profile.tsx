import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "wouter";
import { QrCode, Download, RotateCcw } from "lucide-react";
import { movies } from "../data/movies";

export default function Profile() {
  const movie = movies[0]; // mock a booked movie
  const pastMovie = movies[1];

  return (
    <div className="min-h-[100dvh] flex flex-col bg-gray-50">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full p-4 py-8 md:py-12">
        
        {/* Profile Header */}
        <div className="bg-white border border-brand-gray-200 p-8 flex flex-col md:flex-row items-center gap-8 mb-12">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-200 border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.1)]">
            <img src="https://picsum.photos/seed/user1/200/200" alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <div className="text-center md:text-left">
            <h1 className="font-display font-bold text-3xl uppercase tracking-tighter">ALEXANDER WRIGHT</h1>
            <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mt-2 mb-4">
              MEMBER SINCE 2024
            </div>
            <div className="inline-block bg-black text-brand-orange px-3 py-1 text-[10px] font-bold tracking-widest uppercase">
              GOLD TIER
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          
          <div className="md:col-span-2 flex flex-col gap-8">
            <section>
              <h2 className="font-display font-bold text-xl uppercase tracking-tighter mb-4">UPCOMING BOOKINGS</h2>
              <div className="bg-white border border-brand-gray-200 p-4 md:p-6 flex flex-col md:flex-row gap-6">
                <img src={movie.posterUrl} alt="Poster" className="w-24 md:w-32 object-cover border border-brand-gray-200 hidden sm:block" />
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-display font-bold text-xl uppercase tracking-tighter">{movie.title}</h3>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-brand-orange mt-1">TOMORROW · 14:30 · IMAX</p>
                    </div>
                    <div className="w-12 h-12 bg-black flex items-center justify-center">
                      <QrCode className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  
                  <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">
                    SEATS: F4, F5
                  </div>
                  
                  <button className="mt-auto self-start flex items-center gap-2 border border-brand-gray-200 px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:border-black transition-colors">
                    <Download className="w-3 h-3" /> DOWNLOAD TICKET
                  </button>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl uppercase tracking-tighter mb-4">PAST BOOKINGS</h2>
              <div className="bg-white border border-brand-gray-200 p-4 md:p-6 flex flex-col md:flex-row gap-6 opacity-70">
                <img src={pastMovie.posterUrl} alt="Poster" className="w-20 md:w-24 object-cover border border-brand-gray-200 grayscale" />
                <div className="flex-1 flex flex-col">
                  <h3 className="font-display font-bold text-lg uppercase tracking-tighter text-gray-500">{pastMovie.title}</h3>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-1 mb-4">MARCH 12, 2026 · STANDARD</p>
                  
                  <Link href={`/movies/${pastMovie.id}`} className="mt-auto self-start flex items-center gap-2 text-brand-orange text-[10px] font-bold uppercase tracking-widest hover:text-black transition-colors">
                    <RotateCcw className="w-3 h-3" /> BOOK AGAIN
                  </Link>
                </div>
              </div>
            </section>
          </div>

          <div>
            <section className="bg-white border border-brand-gray-200 p-6 sticky top-24">
              <h2 className="font-display font-bold text-xl uppercase tracking-tighter mb-6">PREFERENCES</h2>
              
              <div className="mb-6">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-3">FAVORITE GENRES</label>
                <div className="flex flex-wrap gap-2">
                  {["SCI-FI", "ACTION", "DRAMA", "THRILLER", "HORROR"].map(g => (
                    <button key={g} className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 border ${g === 'SCI-FI' || g === 'THRILLER' ? 'bg-black text-white border-black' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'}`}>
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-3">SEAT PREFERENCE</label>
                <select className="w-full border border-brand-gray-200 p-2 text-xs font-bold uppercase tracking-widest bg-white focus:outline-none focus:border-black">
                  <option>CENTER</option>
                  <option>AISLE</option>
                  <option>BACK ROW</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-3">NOTIFICATIONS</label>
                <label className="flex items-center gap-3 mb-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="accent-brand-orange w-4 h-4 rounded-none border-gray-300" />
                  <span className="text-xs font-bold uppercase tracking-widest">NEW RELEASES</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="accent-brand-orange w-4 h-4 rounded-none border-gray-300" />
                  <span className="text-xs font-bold uppercase tracking-widest">PROMOTIONS</span>
                </label>
              </div>
            </section>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
