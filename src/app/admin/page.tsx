import { prisma } from "@/lib/prisma";

// Ensure this page is always dynamically rendered so it fetches fresh data
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const bookings = await prisma.booking.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 md:p-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-12 border-b border-white/10 pb-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2 text-white">Brand2Day Admin</h1>
            <p className="text-white/50 text-sm">Manage your discovery call bookings.</p>
          </div>
          <div className="bg-[var(--color-electric-blue)]/10 text-[var(--color-electric-blue)] px-4 py-2 rounded font-bold uppercase tracking-widest text-xs border border-[var(--color-electric-blue)]/30">
            {bookings.length} Bookings
          </div>
        </div>

        {bookings.length === 0 ? (
          <div className="text-center py-20 bg-white/5 border border-white/10 rounded-xl">
            <h3 className="text-xl font-bold text-white/50 mb-2">No Bookings Yet</h3>
            <p className="text-white/30 text-sm">When someone books a call, it will appear here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 text-white/50 text-xs uppercase tracking-widest border-b border-white/10">
                  <th className="p-4 font-bold">Client Name</th>
                  <th className="p-4 font-bold">Email</th>
                  <th className="p-4 font-bold">Scheduled Time</th>
                  <th className="p-4 font-bold">Project Goal</th>
                  <th className="p-4 font-bold">Booked On</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-white/5 transition-colors group">
                    <td className="p-4">
                      <p className="font-bold text-white">{booking.name}</p>
                    </td>
                    <td className="p-4">
                      <a href={`mailto:${booking.email}`} className="text-[var(--color-electric-blue)] hover:underline text-sm">
                        {booking.email}
                      </a>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col">
                        <span className="text-white font-medium text-sm">Aug {booking.date}, 2026</span>
                        <span className="text-white/50 text-xs">{booking.time}</span>
                      </div>
                    </td>
                    <td className="p-4 max-w-xs">
                      <p className="text-white/70 text-sm truncate group-hover:whitespace-normal group-hover:break-words transition-all duration-300">
                        {booking.projectGoal || "—"}
                      </p>
                    </td>
                    <td className="p-4">
                      <span className="text-white/40 text-xs">
                        {new Date(booking.createdAt).toLocaleDateString()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
