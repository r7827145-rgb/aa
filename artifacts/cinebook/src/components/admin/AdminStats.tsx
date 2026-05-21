export default function AdminStats({ stats }: { stats: any }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div className="glass-card p-6 rounded-xl border border-white/5 relative overflow-hidden">
        <div className="text-[#9e9e9e] text-xs font-semibold uppercase tracking-wider mb-2">Total Bookings</div>
        <div className="font-display text-4xl font-bold text-white mb-2">{stats.totalBookings}</div>
        <div className="text-xs font-medium text-[#4caf50] bg-[#4caf50]/10 px-2 py-1 rounded w-fit inline-flex items-center">
          +12% from last week
        </div>
        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#1565c0]/10 rounded-full blur-xl pointer-events-none"></div>
      </div>
      
      <div className="glass-card p-6 rounded-xl border border-white/5 relative overflow-hidden">
        <div className="text-[#9e9e9e] text-xs font-semibold uppercase tracking-wider mb-2">Revenue</div>
        <div className="font-display text-4xl font-bold text-white mb-2">{stats.revenue}</div>
        <div className="text-xs font-medium text-[#4caf50] bg-[#4caf50]/10 px-2 py-1 rounded w-fit inline-flex items-center">
          +8% from last week
        </div>
        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#4caf50]/10 rounded-full blur-xl pointer-events-none"></div>
      </div>
      
      <div className="glass-card p-6 rounded-xl border border-white/5 relative overflow-hidden">
        <div className="text-[#9e9e9e] text-xs font-semibold uppercase tracking-wider mb-2">Movies Showing</div>
        <div className="font-display text-4xl font-bold text-white mb-2">{stats.moviesShowing}</div>
        <div className="text-xs font-medium text-[#42a5f5] bg-[#42a5f5]/10 px-2 py-1 rounded w-fit inline-flex items-center">
          2 premieres this week
        </div>
        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#42a5f5]/10 rounded-full blur-xl pointer-events-none"></div>
      </div>
      
      <div className="glass-card p-6 rounded-xl border border-white/5 relative overflow-hidden">
        <div className="text-[#9e9e9e] text-xs font-semibold uppercase tracking-wider mb-2">Users Today</div>
        <div className="font-display text-4xl font-bold text-white mb-2">{stats.usersToday}</div>
        <div className="text-xs font-medium text-[#ffc107] bg-[#ffc107]/10 px-2 py-1 rounded w-fit inline-flex items-center">
          Average traffic
        </div>
        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#ffc107]/10 rounded-full blur-xl pointer-events-none"></div>
      </div>
    </div>
  );
}