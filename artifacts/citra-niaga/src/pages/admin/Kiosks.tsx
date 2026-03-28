import { useState } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { useListKiosks, useCreateKiosk, useUpdateKiosk, useDeleteKiosk } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Plus, Edit2, Trash2, Store } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

const formSchema = z.object({
  name: z.string().min(1, "Nama wajib diisi"),
  businessType: z.string().min(1, "Jenis usaha wajib diisi"),
  location: z.string().min(1, "Lokasi wajib diisi"),
  description: z.string().optional().nullable(),
  contactPhone: z.string().optional().nullable(),
  isActive: z.boolean().default(true),
});

type FormValues = z.infer<typeof formSchema>;

export default function AdminKiosks() {
  const { data: kiosks, isLoading } = useListKiosks();
  const createMut = useCreateKiosk();
  const updateMut = useUpdateKiosk();
  const deleteMut = useDeleteKiosk();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", businessType: "", location: "", description: "", contactPhone: "", isActive: true },
  });

  const handleOpenEdit = (item: any) => {
    setEditingId(item.id);
    form.reset({
      name: item.name, businessType: item.businessType,
      location: item.location, description: item.description || "",
      contactPhone: item.contactPhone || "", isActive: item.isActive,
    });
    setOpen(true);
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    form.reset({ name: "", businessType: "", location: "", description: "", contactPhone: "", isActive: true });
    setOpen(true);
  };

  const onSubmit = async (values: FormValues) => {
    try {
      if (editingId) {
        await updateMut.mutateAsync({ id: editingId, data: values });
        toast({ title: "Kios berhasil diperbarui" });
      } else {
        await createMut.mutateAsync({ data: values });
        toast({ title: "Kios berhasil ditambahkan" });
      }
      setOpen(false);
      queryClient.invalidateQueries({ queryKey: ["/api/kiosks"] });
    } catch {
      toast({ title: "Terjadi kesalahan", variant: "destructive" });
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Hapus kios ini secara permanen?")) return;
    try {
      await deleteMut.mutateAsync({ id });
      toast({ title: "Kios berhasil dihapus" });
      queryClient.invalidateQueries({ queryKey: ["/api/kiosks"] });
    } catch {
      toast({ title: "Terjadi kesalahan", variant: "destructive" });
    }
  };

  const toggleStatus = async (item: any) => {
    try {
      await updateMut.mutateAsync({ id: item.id, data: { ...item, isActive: !item.isActive } });
      queryClient.invalidateQueries({ queryKey: ["/api/kiosks"] });
    } catch {
      toast({ title: "Gagal mengubah status", variant: "destructive" });
    }
  };

  return (
    <AdminLayout>
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: "linear-gradient(135deg,#1E3A8A,#3B82F6)" }}>
            <Store className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Kios & UMKM</h1>
            <p className="text-gray-500 text-sm">Kelola unit usaha dan tenant Citra Niaga</p>
          </div>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <button
              onClick={handleOpenAdd}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5"
              style={{ background: "linear-gradient(135deg,#1E3A8A,#3B82F6)" }}
            >
              <Plus className="w-4 h-4" /> Tambah Kios
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[520px]">
            <DialogHeader>
              <DialogTitle className="text-lg font-bold">
                {editingId ? "Edit" : "Tambah"} Kios / UMKM
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Nama Usaha</label>
                  <Input {...form.register("name")} className="rounded-xl" />
                  {form.formState.errors.name && <p className="text-xs text-red-500 mt-1">{form.formState.errors.name.message}</p>}
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Jenis Usaha</label>
                  <Input {...form.register("businessType")} placeholder="Kuliner, Kerajinan..." className="rounded-xl" />
                  {form.formState.errors.businessType && <p className="text-xs text-red-500 mt-1">{form.formState.errors.businessType.message}</p>}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">Lokasi / Blok</label>
                  <Input {...form.register("location")} placeholder="Blok A-12" className="rounded-xl" />
                  {form.formState.errors.location && <p className="text-xs text-red-500 mt-1">{form.formState.errors.location.message}</p>}
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">No. Telepon</label>
                  <Input {...form.register("contactPhone")} placeholder="+62..." className="rounded-xl" />
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">Deskripsi (opsional)</label>
                <Textarea {...form.register("description")} rows={3} className="rounded-xl resize-none" />
              </div>
              <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 border border-gray-200">
                <Controller
                  name="isActive"
                  control={form.control}
                  render={({ field }) => (
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  )}
                />
                <div>
                  <p className="text-sm font-semibold text-gray-700">Status Aktif</p>
                  <p className="text-xs text-gray-400">Tampil di halaman publik</p>
                </div>
              </div>
              <button
                type="submit"
                disabled={createMut.isPending || updateMut.isPending}
                className="w-full h-11 rounded-xl text-white font-semibold disabled:opacity-60"
                style={{ background: "linear-gradient(135deg,#1E3A8A,#3B82F6)" }}
              >
                {createMut.isPending || updateMut.isPending ? "Menyimpan..." : "Simpan Kios"}
              </button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Nama Usaha</th>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Jenis</th>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Lokasi</th>
              <th className="text-center px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="text-right px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {isLoading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i}>
                  <td colSpan={5} className="px-5 py-4">
                    <div className="h-4 bg-gray-100 rounded animate-pulse" />
                  </td>
                </tr>
              ))
            ) : kiosks?.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-12 text-gray-400">Belum ada kios terdaftar.</td>
              </tr>
            ) : kiosks?.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-5 py-4">
                  <p className="font-semibold text-gray-900">{item.name}</p>
                  {item.contactPhone && <p className="text-xs text-gray-400 mt-0.5">{item.contactPhone}</p>}
                </td>
                <td className="px-5 py-4 hidden sm:table-cell">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold" style={{ background: "rgba(30,58,138,0.08)", color: "#1E3A8A" }}>
                    {item.businessType}
                  </span>
                </td>
                <td className="px-5 py-4 text-gray-500 hidden md:table-cell">{item.location}</td>
                <td className="px-5 py-4 text-center">
                  <Switch checked={item.isActive} onCheckedChange={() => toggleStatus(item)} />
                </td>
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
