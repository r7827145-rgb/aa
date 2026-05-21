import { useState } from "react";
import AdminNav from "@/components/admin/AdminNav";
import AdminStats from "@/components/admin/AdminStats";
import { movies } from "@/data/movies";
import { useToast } from "@/hooks/use-toast";

const generateMockBookings = (count: number) => {
  return Array.from({ length: count }).map((_, i) => {
    const movie = movies[i % movies.length];
    return {
      id: `BK${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`,
      movieTitle: movie.title,
      date: new Date(Date.now() - Math.random() * 10000000000).toISOString().split('T')[0],
      seats: Math.floor(Math.random() * 4) + 1,
      format: movie.showtimes[0]?.format || "Standard",
      amount: `₹${(Math.floor(Math.random() * 50) + 10) * 100}`,
      status: Math.random() > 0.2 ? "CONFIRMED" : "PENDING"
    };
  });
};

const mockBookings = generateMockBookings(12);
const recentBookings = mockBookings.slice(0, 8);

const mockUsers = [
  { id: 1, name: "Rahul Sharma", email: "rahul@example.com", joined: "2024-01-15", bookings: 12, status: "Active" },
  { id: 2, name: "Priya Patel", email: "priya@example.com", joined: "2024-02-20", bookings: 8, status: "Active" },
  { id: 3, name: "Amit Kumar", email: "amit@example.com", joined: "2024-03-05", bookings: 3, status: "Inactive" },
  { id: 4, name: "Sneha Reddy", email: "sneha@example.com", joined: "2024-03-10", bookings: 5, status: "Active" },
  { id: 5, name: "Vikram Singh", email: "vikram@example.com", joined: "2024-04-01", bookings: 1, status: "Active" },
  { id: 6, name: "Neha Gupta", email: "neha@example.com", joined: "2024-04-12", bookings: 0, status: "Inactive" },
  { id: 7, name: "Arjun Verma", email: "arjun@example.com", joined: "2024-05-22", bookings: 24, status: "Active" },
  { id: 8, name: "Kavita Desai", email: "kavita@example.com", joined: "2024-06-05", bookings: 7, status: "Active" },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const { toast } = useToast();
  const [searchBooking, setSearchBooking] = useState("");

  const stats = {
    totalBookings: 247,
    revenue: "₹1,24,350",
    moviesShowing: movies.filter(m => m.isNowShowing).length,
    usersToday: 38
  };

  const handleComingSoon = (action: string) => {
    toast({
      title: `${action} coming soon`,
      description: "This feature is not yet implemented in the mock admin panel.",
    });
  };

  const filteredBookings = mockBookings.filter(b => b.movieTitle.toLowerCase().includes(searchBooking.toLowerCase()));

  const revenueData = [40, 60, 45, 80, 50, 75, 90]; // mock percentages

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col md:flex-row font-sans text-white">
      <AdminNav activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        <h1 className="font-display text-3xl font-bold mb-8 capitalize tracking-tight">{activeTab}</h1>
        
        {activeTab === "dashboard" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <AdminStats stats={stats} />
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 glass-card p-6 rounded-xl border border-white/5">
                <h2 className="font-display text-xl font-bold mb-6">Recent Bookings</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-[#9e9e9e]">
                        <th className="pb-3 px-4 font-medium">Ref</th>
                        <th className="pb-3 px-4 font-medium">Movie</th>
                        <th className="pb-3 px-4 font-medium">Seats</th>
                        <th className="pb-3 px-4 font-medium">Format</th>
                        <th className="pb-3 px-4 font-medium">Amount</th>
                        <th className="pb-3 px-4 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentBookings.map((booking, i) => (
                        <tr key={booking.id} className={`border-b border-white/5 hover:bg-white/5 transition-colors ${i % 2 === 0 ? 'bg-white/[0.02]' : ''}`}>
                          <td className="py-3 px-4 font-mono text-[#9e9e9e]">{booking.id}</td>
                          <td className="py-3 px-4 font-medium">{booking.movieTitle}</td>
                          <td className="py-3 px-4">{booking.seats}</td>
                          <td className="py-3 px-4 text-[#9e9e9e]">{booking.format}</td>
                          <td className="py-3 px-4">{booking.amount}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 rounded text-xs font-bold ${booking.status === 'CONFIRMED' ? 'bg-[#4caf50]/20 text-[#4caf50]' : 'bg-[#ffc107]/20 text-[#ffc107]'}`}>
                              {booking.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              
              <div className="glass-card p-6 rounded-xl border border-white/5">
                <h2 className="font-display text-xl font-bold mb-6">Revenue (7 Days)</h2>
                <div className="flex items-end gap-3 h-48 mt-8">
                  {revenueData.map((val, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                      <div className="w-full bg-gradient-to-t from-[#1565c0] to-[#42a5f5] rounded-t-sm transition-all group-hover:brightness-125" style={{ height: `${val}%` }}></div>
                      <span className="text-xs text-[#9e9e9e]">D{i+1}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "movies" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-end">
              <button 
                onClick={() => handleComingSoon("Add movie")}
                className="btn-hs-primary text-sm py-2 px-4"
                data-testid="button-add-movie"
              >
                + ADD MOVIE
              </button>
            </div>
            
            <div className="glass-card rounded-xl border border-white/5 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-[#9e9e9e] bg-white/[0.02]">
                      <th className="py-4 px-6 font-medium">Poster</th>
                      <th className="py-4 px-6 font-medium">Title</th>
                      <th className="py-4 px-6 font-medium">Genre</th>
                      <th className="py-4 px-6 font-medium">Score</th>
                      <th className="py-4 px-6 font-medium">Status</th>
                      <th className="py-4 px-6 font-medium">Showtimes</th>
                      <th className="py-4 px-6 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {movies.map((movie, i) => (
                      <tr key={movie.id} className={`border-b border-white/5 hover:bg-white/5 transition-colors ${i % 2 === 0 ? 'bg-transparent' : 'bg-white/[0.01]'}`}>
                        <td className="py-3 px-6">
                          <img src={movie.posterUrl} alt={movie.title} className="w-10 h-14 object-cover rounded shadow-sm border border-white/10" />
                        </td>
                        <td className="py-3 px-6 font-medium font-display">{movie.title}</td>
                        <td className="py-3 px-6 text-[#9e9e9e]">{movie.genre.slice(0,2).join(", ")}</td>
                        <td className="py-3 px-6 text-[#4caf50] font-bold">{movie.score}%</td>
                        <td className="py-3 px-6">
                          {movie.isNowShowing ? (
                            <span className="text-xs bg-[#1e88e5]/20 text-[#42a5f5] px-2 py-1 rounded font-medium">NOW SHOWING</span>
                          ) : (
                            <span className="text-xs bg-white/10 text-[#9e9e9e] px-2 py-1 rounded font-medium">COMING SOON</span>
                          )}
                        </td>
                        <td className="py-3 px-6">{movie.showtimes.length}</td>
                        <td className="py-3 px-6">
                          <button 
                            onClick={() => handleComingSoon("Edit movie")}
                            className="text-xs border border-white/20 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded transition-colors"
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "bookings" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex gap-4">
              <input 
                type="text" 
                placeholder="Search by movie name..." 
                value={searchBooking}
                onChange={(e) => setSearchBooking(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm w-full max-w-sm focus:outline-none focus:border-[#1e88e5]"
              />
            </div>
            
            <div className="glass-card rounded-xl border border-white/5 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-[#9e9e9e] bg-white/[0.02]">
                      <th className="py-4 px-6 font-medium">Ref</th>
                      <th className="py-4 px-6 font-medium">Movie</th>
                      <th className="py-4 px-6 font-medium">Date</th>
                      <th className="py-4 px-6 font-medium">Seats</th>
                      <th className="py-4 px-6 font-medium">Format</th>
                      <th className="py-4 px-6 font-medium">Amount</th>
                      <th className="py-4 px-6 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBookings.map((booking, i) => (
                      <tr key={booking.id} className={`border-b border-white/5 hover:bg-white/5 transition-colors ${i % 2 === 0 ? 'bg-transparent' : 'bg-white/[0.01]'}`}>
                        <td className="py-3 px-6 font-mono text-[#9e9e9e]">{booking.id}</td>
                        <td className="py-3 px-6 font-medium">{booking.movieTitle}</td>
                        <td className="py-3 px-6 text-[#9e9e9e]">{booking.date}</td>
                        <td className="py-3 px-6">{booking.seats}</td>
                        <td className="py-3 px-6 text-[#9e9e9e]">{booking.format}</td>
                        <td className="py-3 px-6 font-mono">{booking.amount}</td>
                        <td className="py-3 px-6">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${booking.status === 'CONFIRMED' ? 'bg-[#4caf50]/20 text-[#4caf50]' : 'bg-[#ffc107]/20 text-[#ffc107]'}`}>
                            {booking.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "users" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="glass-card rounded-xl border border-white/5 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-[#9e9e9e] bg-white/[0.02]">
                      <th className="py-4 px-6 font-medium w-16">Avatar</th>
                      <th className="py-4 px-6 font-medium">Name</th>
                      <th className="py-4 px-6 font-medium">Email</th>
                      <th className="py-4 px-6 font-medium">Member Since</th>
                      <th className="py-4 px-6 font-medium">Bookings</th>
                      <th className="py-4 px-6 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockUsers.map((u, i) => (
                      <tr key={u.id} className={`border-b border-white/5 hover:bg-white/5 transition-colors ${i % 2 === 0 ? 'bg-transparent' : 'bg-white/[0.01]'}`}>
                        <td className="py-3 px-6">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-xs font-bold border border-white/10">
                            {u.name.split(" ").map(n => n[0]).join("")}
                          </div>
                        </td>
                        <td className="py-3 px-6 font-medium">{u.name}</td>
                        <td className="py-3 px-6 text-[#9e9e9e]">{u.email}</td>
                        <td className="py-3 px-6 text-[#9e9e9e]">{u.joined}</td>
                        <td className="py-3 px-6">{u.bookings}</td>
                        <td className="py-3 px-6">
                          <div className="flex items-center gap-2 text-xs font-medium">
                            <div className={`w-2 h-2 rounded-full ${u.status === 'Active' ? 'bg-[#4caf50]' : 'bg-gray-500'}`}></div>
                            {u.status}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="max-w-2xl space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="glass-card rounded-xl border border-white/5 p-6 space-y-8">
              <h2 className="font-display text-xl font-bold border-b border-white/10 pb-4">Platform Settings</h2>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-white text-base">Maintenance Mode</h3>
                    <p className="text-sm text-[#9e9e9e] mt-1">Take the booking platform offline</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#e53935]"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-white text-base">Allow New Bookings</h3>
                    <p className="text-sm text-[#9e9e9e] mt-1">Users can create new ticket bookings</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1e88e5]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-white text-base">Email Notifications</h3>
                    <p className="text-sm text-[#9e9e9e] mt-1">Send booking confirmations via email</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1e88e5]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-white text-base">Cash Payments Only</h3>
                    <p className="text-sm text-[#9e9e9e] mt-1">Disable online payment gateways</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1e88e5]"></div>
                  </label>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10">
                <button 
                  onClick={() => handleComingSoon("Save Settings")}
                  className="btn-hs-primary text-sm w-full md:w-auto"
                >
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}