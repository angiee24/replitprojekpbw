import { useState } from "react";
import { useLogin } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPin, Lock, Mail, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const loginMutation = useLogin();
  const { toast } = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};
    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email !== "admin") {
      newErrors.email = "Enter a valid email address.";
    }
    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 4) {
      newErrors.password = "Password must be at least 4 characters.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      await loginMutation.mutateAsync({ data: { username: email, password } });
      toast({ title: "Login berhasil", description: "Selamat datang di panel admin." });
      window.location.href = "/admin";
    } catch {
      toast({
        title: "Login Gagal",
        description: "Email atau password salah. Silakan coba lagi.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left — blue gradient panel */}
      <div
        className="hidden lg:flex w-1/2 relative overflow-hidden items-center justify-center"
        style={{ background: "linear-gradient(145deg, #1E3A8A 0%, #3B82F6 100%)" }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.3),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.2),transparent_50%)]" />
        </div>
        <img
          src={`${import.meta.env.BASE_URL}images/hero-banner.png`}
          alt="Citra Niaga"
          className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-30"
        />
        <div className="relative z-10 text-center text-white px-12">
          <div className="bg-white/20 p-5 rounded-3xl inline-flex mb-8 backdrop-blur-md border border-white/30 shadow-2xl">
            <MapPin className="w-14 h-14" />
          </div>
          <h1 className="text-5xl font-serif font-bold mb-3 drop-shadow-lg">Citra Niaga</h1>
          <p className="text-lg text-white/80 font-medium tracking-wide">Samarinda Management Portal</p>
          <div className="mt-10 grid grid-cols-2 gap-4 text-left">
            {[
              { label: "Total Destinasi", value: "5+" },
              { label: "Total Kios", value: "8+" },
              { label: "Total Galeri", value: "8+" },
              { label: "Rating", value: "4.6★" },
            ].map((s) => (
              <div key={s.label} className="bg-white/10 border border-white/20 rounded-2xl px-4 py-3 backdrop-blur-sm">
                <p className="text-white/60 text-xs font-medium">{s.label}</p>
                <p className="text-white text-2xl font-bold mt-0.5">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right — form panel */}
      <div className="flex-1 flex items-center justify-center bg-gray-50 p-8">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <div
              className="inline-flex p-4 rounded-2xl mb-3"
              style={{ background: "linear-gradient(135deg, #1E3A8A, #3B82F6)" }}
            >
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Citra Niaga Admin</h2>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Selamat Datang</h2>
              <p className="text-gray-500 mt-1 text-sm">Masuk ke panel administrasi Citra Niaga.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <Label htmlFor="email" className="text-sm font-semibold text-gray-700 mb-1.5 block">
                  Email / Username
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="email"
                    type="text"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: undefined })); }}
                    className={`h-12 pl-10 rounded-xl border-gray-200 bg-gray-50 focus:bg-white transition-colors ${errors.email ? "border-red-400 focus:ring-red-400" : ""}`}
                    placeholder="admin@citraniaga.id"
                  />
                </div>
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <Label htmlFor="password" className="text-sm font-semibold text-gray-700 mb-1.5 block">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: undefined })); }}
                    className={`h-12 pl-10 rounded-xl border-gray-200 bg-gray-50 focus:bg-white transition-colors ${errors.password ? "border-red-400 focus:ring-red-400" : ""}`}
                    placeholder="••••••••"
                  />
                </div>
                {errors.password && (
                  <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.password}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loginMutation.isPending}
                className="w-full h-12 rounded-xl text-white font-semibold text-base transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                style={{ background: "linear-gradient(135deg, #1E3A8A, #3B82F6)" }}
              >
                {loginMutation.isPending ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Memproses...
                  </span>
                ) : (
                  "Masuk ke Dashboard"
                )}
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-gray-100">
              <p className="text-xs text-gray-400 text-center">
                Akses terbatas untuk admin yang berwenang.
              </p>
            </div>
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            <a href="/" className="hover:text-blue-700 hover:underline transition-colors">
              ← Kembali ke website publik
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
