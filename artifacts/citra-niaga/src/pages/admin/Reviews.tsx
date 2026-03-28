import { AdminLayout } from "@/components/layout/AdminLayout";
import { useListReviews, useDeleteReview } from "@workspace/api-client-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trash2, Star, MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";

export default function AdminReviews() {
  const { data: reviews, isLoading } = useListReviews();
  const deleteMut = useDeleteReview();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const handleDelete = async (id: number) => {
    if (!confirm("Hapus ulasan ini secara permanen?")) return;
    try {
      await deleteMut.mutateAsync({ id });
      toast({ title: "Ulasan berhasil dihapus" });
      queryClient.invalidateQueries({ queryKey: ["/api/reviews"] });
    } catch {
      toast({ title: "Terjadi kesalahan", variant: "destructive" });
    }
  };

  const avgRating = reviews && reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : "0.0";

  return (
    <AdminLayout>
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: "linear-gradient(135deg,#1E3A8A,#3B82F6)" }}>
          <MessageSquare className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Review Pengunjung</h1>
          <p className="text-gray-500 text-sm">Moderasi ulasan dari pengunjung Citra Niaga</p>
        </div>
      </div>

      {/* Summary bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(30,58,138,0.08)" }}>
            <MessageSquare className="w-5 h-5 text-blue-800" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-gray-900">{reviews?.length ?? 0}</p>
            <p className="text-xs text-gray-500 font-medium">Total Ulasan</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-yellow-50">
            <Star className="w-5 h-5 text-yellow-500 fill-yellow-400" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-gray-900">{avgRating}</p>
            <p className="text-xs text-gray-500 font-medium">Rata-rata Bintang</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 flex items-center gap-4 col-span-2 sm:col-span-1">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-green-50">
            <Star className="w-5 h-5 text-green-500 fill-green-400" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-gray-900">
              {reviews?.filter((r) => r.rating >= 4).length ?? 0}
            </p>
            <p className="text-xs text-gray-500 font-medium">Ulasan Positif (4–5★)</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Pengunjung</th>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Rating</th>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Ulasan</th>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Tanggal</th>
              <th className="text-right px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {isLoading ? (
              [...Array(4)].map((_, i) => (
                <tr key={i}>
                  <td colSpan={5} className="px-5 py-4">
                    <div className="h-4 bg-gray-100 rounded animate-pulse" />
                  </td>
                </tr>
              ))
            ) : reviews?.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-12 text-gray-400">Belum ada ulasan.</td>
              </tr>
            ) : reviews?.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                      style={{ background: "linear-gradient(135deg,#1E3A8A,#3B82F6)" }}
                    >
                      {item.visitorName[0].toUpperCase()}
                    </div>
                    <span className="font-semibold text-gray-900">{item.visitorName}</span>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i < item.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-200 fill-gray-200"}`}
                      />
                    ))}
                    <span className="text-xs text-gray-500 ml-1 font-medium">{item.rating}.0</span>
                  </div>
                </td>
                <td className="px-5 py-4 text-gray-500 hidden md:table-cell max-w-xs">
                  <p className="line-clamp-2 text-sm">{item.comment}</p>
                </td>
                <td className="px-5 py-4 text-xs text-gray-400 whitespace-nowrap hidden sm:table-cell">
                  {item.visitDate ? format(new Date(item.visitDate), "d MMM yyyy") : "—"}
                </td>
                <td className="px-5 py-4 text-right">
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="flex items-center gap-1.5 ml-auto px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-red-600 hover:bg-red-500 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
