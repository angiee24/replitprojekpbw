import { ReactNode, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth-context";
import { useLogout } from "@workspace/api-client-react";
import {
  LayoutDashboard,
  Clock,
  Image as ImageIcon,
  Store,
  Star,
  LogOut,
  MapPin,
  Menu,
  Bell,
  ChevronRight,
} from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const adminNav = [
  { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { name: "Data Sejarah", path: "/admin/history", icon: Clock },
  { name: "Galeri", path: "/admin/gallery", icon: ImageIcon },
  { name: "Kios & UMKM", path: "/admin/kiosks", icon: Store },
  { name: "Review", path: "/admin/reviews", icon: Star },
];

const pageTitles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/history": "Data Sejarah",
  "/admin/gallery": "Galeri",
  "/admin/kiosks": "Kios & UMKM",
  "/admin/reviews": "Review Pengunjung",
};

function SidebarContent({ location, onLogout, isPending, username }: {
  location: string;
  onLogout: () => void;
  isPending: boolean;
  username?: string;
}) {
  return (
    <div className="flex flex-col h-full text-white" style={{ background: "linear-gradient(180deg, #1E3A8A 0%, #1d4ed8 60%, #2563eb 100%)" }}>
      {/* Logo */}
      <div className="px-6 py-7 border-b border-white/10">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm border border-white/20 group-hover:bg-white/30 transition-colors">
            <MapPin className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-serif font-bold text-lg tracking-tight text-white">Citra Niaga</span>
            <p className="text-xs text-blue-200 font-medium tracking-wider uppercase">Admin Panel</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        <p className="text-blue-300 text-xs font-semibold uppercase tracking-widest px-3 mb-3">Menu Utama</p>
        {adminNav.map((item) => {
          const isActive = location === item.path;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                isActive
                  ? "bg-white text-blue-900 shadow-lg shadow-black/20"
                  : "text-blue-100 hover:bg-white/10 hover:text-white"
              }`}
            >
              <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? "text-blue-700" : "text-blue-300 group-hover:text-white"}`} />
              <span className="font-medium text-sm">{item.name}</span>
              {isActive && <ChevronRight className="w-4 h-4 ml-auto text-blue-500" />}
            </Link>
          );
        })}
      </nav>

      {/* User + Logout */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-3 py-3 mb-3 rounded-xl bg-white/10 border border-white/10">
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-blue-800 font-bold text-sm flex-shrink-0">
            {username?.[0]?.toUpperCase() || "A"}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-semibold text-white truncate">{username || "Admin"}</p>
            <p className="text-xs text-blue-200">Administrator</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          disabled={isPending}
          className="w-full flex items-center justify-center gap-2 h-10 px-4 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold text-sm transition-colors disabled:opacity-60"
        >
          <LogOut className="w-4 h-4" />
          {isPending ? "Keluar..." : "Logout"}
        </button>
      </div>
    </div>
  );
}

export function AdminLayout({ children }: { children: ReactNode }) {
  const [location, setLocation] = useLocation();
  const { user, isLoading, isAuthenticated } = useAuth();
  const logoutMutation = useLogout();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      setLocation("/login");
    }
  }, [isLoading, isAuthenticated]);

  if (!isLoading && !isAuthenticated) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-700 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500 text-sm font-medium">Memuat panel admin...</p>
        </div>
      </div>
    );
  }

  const handleLogout = async () => {
    await logoutMutation.mutateAsync();
    window.location.href = "/";
  };

  const pageTitle = pageTitles[location] || "Admin";

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 flex-shrink-0 shadow-xl">
        <SidebarContent
          location={location}
          onLogout={handleLogout}
          isPending={logoutMutation.isPending}
          username={user?.username}
        />
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 shadow-sm flex items-center justify-between px-6 h-16 flex-shrink-0">
          <div className="flex items-center gap-4">
            {/* Mobile hamburger */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-64">
                <SidebarContent
                  location={location}
                  onLogout={handleLogout}
                  isPending={logoutMutation.isPending}
                  username={user?.username}
                />
              </SheetContent>
            </Sheet>

            <div>
              <h1 className="text-lg font-bold text-gray-900">{pageTitle}</h1>
              <p className="text-xs text-gray-400 hidden sm:block">Citra Niaga Samarinda</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-xl hover:bg-gray-100 transition-colors">
              <Bell className="w-5 h-5 text-gray-500" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            <div className="flex items-center gap-2.5 pl-4 border-l border-gray-200">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-md"
                style={{ background: "linear-gradient(135deg, #1E3A8A, #3B82F6)" }}
              >
                {user?.username?.[0]?.toUpperCase() || "A"}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-gray-800">
                  Selamat datang, <span className="text-blue-700">{user?.username || "Admin"}</span>
                </p>
                <p className="text-xs text-gray-400">Administrator</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50 p-4 md:p-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
