import { AdminLayout } from "@/components/layout/AdminLayout";
import { useGetStats } from "@workspace/api-client-react";
import { useAuth } from "@/lib/auth-context";
import {
  Users, Store, Star, Image as ImageIcon, Clock, TrendingUp, ArrowUpRight
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import { format, parseISO } from "date-fns";
import { Link } from "wouter";

const statCards = [
  {
    key: "totalVisitors",
    label: "Total Kunjungan",
    sub: "halaman diakses",
    icon: Users,
    gradient: "from-blue-900 to-blue-600",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-100",
  },
  {
    key: "totalKiosks",
    label: "Total UMKM / Kios",
    sub: "unit terdaftar",
    icon: Store,
    gradient: "from-indigo-800 to-indigo-500",
    iconBg: "bg-indigo-400/20",
    iconColor: "text-indigo-100",
  },
  {
    key: "totalGalleryItems",
    label: "Total Galeri",
    sub: "foto diunggah",
    icon: ImageIcon,
    gradient: "from-blue-700 to-cyan-500",
    iconBg: "bg-cyan-400/20",
    iconColor: "text-cyan-100",
  },
  {
    key: "totalReviews",
    label: "Total Review",
    sub: `rata-rata bintang`,
    icon: Star,
    gradient: "from-red-700 to-red-500",
    iconBg: "bg-red-400/20",
    iconColor: "text-red-100",
    isRating: true,
  },
];

const quickLinks = [
  { label: "Kelola Sejarah", path: "/admin/history", icon: Clock, color: "bg-blue-50 text-blue-700 border-blue-200" },
  { label: "Kelola Galeri", path: "/admin/gallery", icon: ImageIcon, color: "bg-indigo-50 text-indigo-700 border-indigo-200" },
  { label: "Kelola Kios", path: "/admin/kiosks", icon: Store, color: "bg-cyan-50 text-cyan-700 border-cyan-200" },
  { label: "Kelola Review", path: "/admin/reviews", icon: Star, color: "bg-red-50 text-red-700 border-red-200" },
];

export default function Dashboard() {
  const { data: stats, isLoading } = useGetStats();
  const { user } = useAuth();

  const chartData =
    stats?.recentVisits?.map((v) => ({
      date: format(parseISO(v.date), "d MMM"),
      Kunjungan: v.count,
    })) || [];

  const statValues: Record<string, number | string> = {
    totalVisitors: stats?.totalVisitors ?? 0,
    totalKiosks: stats?.totalKiosks ?? 0,
    totalGalleryItems: stats?.totalGalleryItems ?? 0,
    totalReviews: stats?.totalReviews ?? 0,
  };

  return (
    <AdminLayout>
      {/* Welcome Banner */}
      <div
        className="rounded-2xl p-6 mb-8 text-white relative overflow-hidden shadow-lg"
        style={{ background: "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)" }}
      >
        <div className="absolute right-0 top-0 w-64 h-full opacity-10 pointer-events-none">
          <div className="absolute top-4 right-4 w-32 h-32 rounded-full border-4 border-white" />
          <div className="absolute bottom-4 right-16 w-20 h-20 rounded-full border-2 border-white" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 text-blue-200 text-sm font-medium mb-1">
            <TrendingUp className="w-4 h-4" />
            Panel Administrasi
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mb-1">
            Selamat Datang, {user?.username || "Admin"} 👋
          </h1>
          <p className="text-blue-200 text-sm">
            Pantau dan kelola data Citra Niaga Samarinda dari satu tempat.
          </p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {statCards.map((card) => {
          const Icon = card.icon;
          const value = statValues[card.key];
          return (
            <div
              key={card.key}
              className={`bg-gradient-to-br ${card.gradient} rounded-2xl p-5 text-white shadow-lg hover:shadow-xl transition-shadow`}
            >
              {isLoading ? (
                <div className="animate-pulse space-y-3">
                  <div className="w-10 h-10 bg-white/20 rounded-xl" />
                  <div className="h-8 w-16 bg-white/20 rounded" />
                  <div className="h-4 w-24 bg-white/20 rounded" />
                </div>
              ) : (
                <>
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${card.iconBg}`}>
                    <Icon className={`w-5 h-5 ${card.iconColor}`} />
                  </div>
                  <p className="text-3xl font-extrabold tracking-tight">
                    {card.isRating
                      ? `${stats?.averageRating?.toFixed(1) ?? "0.0"}★`
                      : value}
                  </p>
                  <p className="text-white/70 text-sm font-medium mt-1">{card.label}</p>
                  <p className="text-white/50 text-xs mt-0.5">{card.sub}</p>
                </>
              )}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Traffic Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Traffic Pengunjung</h2>
              <p className="text-gray-500 text-sm">30 hari terakhir</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 bg-green-50 border border-green-200 px-3 py-1 rounded-full">
              <ArrowUpRight className="w-3 h-3" /> Live
            </span>
          </div>
          {chartData.length === 0 && !isLoading ? (
            <div className="flex items-center justify-center h-56 text-gray-400 text-sm">
              Belum ada data kunjungan.
            </div>
          ) : (
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F0F0" />
                  <XAxis dataKey="date" stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#9CA3AF" fontSize={11} tickLine={false} axisLine={false} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #E5E7EB",
                      borderRadius: "12px",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                      fontSize: 13,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="Kunjungan"
                    stroke="#2563EB"
                    strokeWidth={2.5}
                    fill="url(#colorVisits)"
                    dot={{ r: 3, fill: "#2563EB", strokeWidth: 0 }}
                    activeDot={{ r: 5, fill: "#1E3A8A" }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Quick Access */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-1">Akses Cepat</h2>
          <p className="text-gray-500 text-sm mb-5">Kelola data langsung</p>
          <div className="space-y-3">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl border font-medium text-sm transition-all hover:shadow-sm hover:-translate-y-0.5 ${link.color}`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  {link.label}
                  <ChevronRightIcon className="w-4 h-4 ml-auto opacity-50" />
                </Link>
              );
            })}
          </div>

          <div className="mt-6 pt-5 border-t border-gray-100">
            <p className="text-xs text-gray-400 text-center">
              Admin: <span className="font-semibold text-gray-600">{user?.username}</span>
            </p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
