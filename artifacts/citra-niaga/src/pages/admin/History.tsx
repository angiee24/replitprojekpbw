import { useState } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { useListHistory, useCreateHistory, useUpdateHistory, useDeleteHistory } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Edit2, Trash2, Clock } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

const formSchema = z.object({
  title: z.string().min(1, "Judul wajib diisi"),
  content: z.string().min(1, "Konten wajib diisi"),
  year: z.string().min(4).max(4, "Tahun harus 4 digit"),
  imageUrl: z.string().optional().nullable(),
});

type FormValues = z.infer<typeof formSchema>;

export default function AdminHistory() {
  const { data: history, isLoading } = useListHistory();
  const createMut = useCreateHistory();
  const updateMut = useUpdateHistory();
  const deleteMut = useDeleteHistory();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { title: "", content: "", year: "", imageUrl: "" },
  });

  const handleOpenEdit = (item: any) => {
    setEditingId(item.id);
    form.reset({ title: item.title, content: item.content, year: item.year, imageUrl: item.imageUrl || "" });
    setOpen(true);
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    form.reset({ title: "", content: "", year: "", imageUrl: "" });
    setOpen(true);
  };

  const onSubmit = async (values: FormValues) => {
    try {
      if (editingId) {
        await updateMut.mutateAsync({ id: editingId, data: values });
        toast({ title: "Data berhasil diperbarui" });
      } else {
        await createMut.mutateAsync({ data: values });
        toast({ title: "Data berhasil ditambahkan" });
      }
      setOpen(false);
      queryClient.invalidateQueries({ queryKey: ["/api/history"] });
    } catch {
      toast({ title: "Terjadi kesalahan", variant: "destructive" });
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Hapus data ini secara permanen?")) return;
    try {
      await deleteMut.mutateAsync({ id });
      toast({ title: "Data berhasil dihapus" });
      queryClient.invalidateQueries({ queryKey: ["/api/history"] });
    } catch {
      toast({ title: "Terjadi kesalahan", variant: "destructive" });
    }
  };

  const sorted = history?.slice().sort((a, b) => parseInt(a.year) - parseInt(b.year));

  return (
    <AdminLayout>
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: "linear-gradient(135deg,#1E3A8A,#3B82F6)" }}>
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Data Sejarah</h1>
            <p className="text-gray-500 text-sm">Kelola linimasa sejarah Citra Niaga</p>
          </div>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <button
              onClick={handleOpenAdd}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5"
              style={{ background: "linear-gradient(135deg,#1E3A8A,#3B82F6)" }}
            >
              <Plus className="w-4 h-4" /> Tambah Data
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[520px]">
            <DialogHeader>
              <DialogTitle className="text-lg font-bold">
                {editingId ? "Edit" : "Tambah"} Data Sejarah
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Tahun</label>
                  <Input {...form.register("year")} placeholder="1988" className="rounded-xl" />
                  {form.formState.errors.year && <p className="text-xs text-red-500 mt-1">{form.formState.errors.year.message}</p>}
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Judul</label>
                  <Input {...form.register("title")} placeholder="Nama peristiwa" className="rounded-xl" />
                  {form.formState.errors.title && <p className="text-xs text-red-500 mt-1">{form.formState.errors.title.message}</p>}
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Deskripsi</label>
                <Textarea {...form.register("content")} rows={4} className="rounded-xl resize-none" />
                {form.formState.errors.content && <p className="text-xs text-red-500 mt-1">{form.formState.errors.content.message}</p>}
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">URL Gambar (opsional)</label>
                <Input {...form.register("imageUrl")} placeholder="https://..." className="rounded-xl" />
              </div>
              <button
                type="submit"
                disabled={createMut.isPending || updateMut.isPending}
                className="w-full h-11 rounded-xl text-white font-semibold disabled:opacity-60 transition-all"
                style={{ background: "linear-gradient(135deg,#1E3A8A,#3B82F6)" }}
              >
                {createMut.isPending || updateMut.isPending ? "Menyimpan..." : "Simpan Data"}
              </button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider w-24">Tahun</th>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Judul</th>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Deskripsi</th>
              <th className="text-right px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {isLoading ? (
              [...Array(4)].map((_, i) => (
                <tr key={i}>
                  <td colSpan={4} className="px-5 py-4">
                    <div className="h-4 bg-gray-100 rounded animate-pulse w-full" />
                  </td>
                </tr>
              ))
            ) : sorted?.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center py-12 text-gray-400">Belum ada data sejarah.</td>
              </tr>
            ) : sorted?.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-5 py-4">
                  <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg text-xs font-bold text-white" style={{ background: "linear-gradient(135deg,#1E3A8A,#3B82F6)" }}>
                    {item.year}
                  </span>
                </td>
                <td className="px-5 py-4 font-semibold text-gray-900">{item.title}</td>
                <td className="px-5 py-4 text-gray-500 hidden md:table-cell max-w-xs truncate">{item.content}</td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => handleOpenEdit(item)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-all hover:shadow-md"
                      style={{ background: "linear-gradient(135deg,#1E3A8A,#3B82F6)" }}
                    >
                      <Edit2 className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-red-600 hover:bg-red-500 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Hapus
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
