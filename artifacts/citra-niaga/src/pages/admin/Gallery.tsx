import { useState } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { useListGallery, useCreateGallery, useUpdateGallery, useDeleteGallery } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Edit2, Trash2, Image as ImageIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

const formSchema = z.object({
  title: z.string().min(1, "Judul wajib diisi"),
  category: z.string().min(1, "Kategori wajib diisi"),
  imageUrl: z.string().url("URL gambar tidak valid").min(1),
  description: z.string().optional().nullable(),
});

type FormValues = z.infer<typeof formSchema>;

const CATEGORIES = ["area", "activities", "events", "atmosphere"];

export default function AdminGallery() {
  const { data: gallery, isLoading } = useListGallery();
  const createMut = useCreateGallery();
  const updateMut = useUpdateGallery();
  const deleteMut = useDeleteGallery();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { title: "", category: "area", imageUrl: "", description: "" },
  });

  const handleOpenEdit = (item: any) => {
    setEditingId(item.id);
    form.reset({ title: item.title, category: item.category, imageUrl: item.imageUrl, description: item.description || "" });
    setOpen(true);
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    form.reset({ title: "", category: "area", imageUrl: "", description: "" });
    setOpen(true);
  };

  const onSubmit = async (values: FormValues) => {
    try {
      if (editingId) {
        await updateMut.mutateAsync({ id: editingId, data: values });
        toast({ title: "Foto berhasil diperbarui" });
      } else {
        await createMut.mutateAsync({ data: values });
        toast({ title: "Foto berhasil ditambahkan" });
      }
      setOpen(false);
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
    } catch {
      toast({ title: "Terjadi kesalahan", variant: "destructive" });
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Hapus foto ini secara permanen?")) return;
    try {
      await deleteMut.mutateAsync({ id });
      toast({ title: "Foto berhasil dihapus" });
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
    } catch {
      toast({ title: "Terjadi kesalahan", variant: "destructive" });
    }
  };

  return (
    <AdminLayout>
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: "linear-gradient(135deg,#1E3A8A,#3B82F6)" }}>
            <ImageIcon className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Manajemen Galeri</h1>
            <p className="text-gray-500 text-sm">Kelola foto dan media Citra Niaga</p>
          </div>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <button
              onClick={handleOpenAdd}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5"
              style={{ background: "linear-gradient(135deg,#1E3A8A,#3B82F6)" }}
            >
              <Plus className="w-4 h-4" /> Tambah Foto
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[520px]">
            <DialogHeader>
              <DialogTitle className="text-lg font-bold">
                {editingId ? "Edit" : "Tambah"} Foto Galeri
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">URL Gambar</label>
                <Input {...form.register("imageUrl")} placeholder="https://images.unsplash.com/..." className="rounded-xl" />
                {form.formState.errors.imageUrl && <p className="text-xs text-red-500 mt-1">{form.formState.errors.imageUrl.message}</p>}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Judul</label>
                  <Input {...form.register("title")} className="rounded-xl" />
                  {form.formState.errors.title && <p className="text-xs text-red-500 mt-1">{form.formState.errors.title.message}</p>}
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Kategori</label>
                  <select
                    {...form.register("category")}
                    className="w-full h-10 rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Deskripsi (opsional)</label>
                <Textarea {...form.register("description")} rows={3} className="rounded-xl resize-none" />
              </div>
              <button
                type="submit"
                disabled={createMut.isPending || updateMut.isPending}
                className="w-full h-11 rounded-xl text-white font-semibold disabled:opacity-60"
                style={{ background: "linear-gradient(135deg,#1E3A8A,#3B82F6)" }}
              >
                {createMut.isPending || updateMut.isPending ? "Menyimpan..." : "Simpan Foto"}
              </button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-gray-100 rounded-2xl aspect-[4/3] animate-pulse" />
          ))}
        </div>
      ) : gallery?.length === 0 ? (
        <div className="text-center py-20 text-gray-400">Belum ada foto dalam galeri.</div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {gallery?.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm group hover:shadow-md transition-shadow">
              <div className="aspect-[4/3] relative overflow-hidden">
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    onClick={() => handleOpenEdit(item)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white shadow"
                    style={{ background: "linear-gradient(135deg,#1E3A8A,#3B82F6)" }}
                  >
                    <Edit2 className="w-3 h-3" /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-red-600 hover:bg-red-500 shadow"
                  >
                    <Trash2 className="w-3 h-3" /> Hapus
                  </button>
                </div>
                <span className="absolute top-2 left-2 text-xs font-bold px-2 py-0.5 rounded-md text-white" style={{ background: "rgba(30,58,138,0.85)" }}>
                  {item.category}
                </span>
              </div>
              <div className="p-3">
                <h3 className="font-semibold text-sm text-gray-900 truncate">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
