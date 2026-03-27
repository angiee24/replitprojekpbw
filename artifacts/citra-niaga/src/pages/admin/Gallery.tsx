import { useState } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { useListGallery, useCreateGallery, useUpdateGallery, useDeleteGallery } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Edit2, Trash2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

const formSchema = z.object({
  title: z.string().min(1),
  category: z.string().min(1),
  imageUrl: z.string().url("Must be a valid URL"),
  description: z.string().optional().nullable(),
});

export default function AdminGallery() {
  const { data: gallery, isLoading } = useListGallery();
  const createMut = useCreateGallery();
  const updateMut = useUpdateGallery();
  const deleteMut = useDeleteGallery();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { title: "", category: "Atmosphere", imageUrl: "", description: "" }
  });

  const handleOpenEdit = (item: any) => {
    setEditingId(item.id);
    form.reset({
      title: item.title,
      category: item.category,
      imageUrl: item.imageUrl,
      description: item.description || ""
    });
    setOpen(true);
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    form.reset({ title: "", category: "Atmosphere", imageUrl: "", description: "" });
    setOpen(true);
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      if (editingId) {
        await updateMut.mutateAsync({ id: editingId, data: values });
        toast({ title: "Updated successfully" });
      } else {
        await createMut.mutateAsync({ data: values });
        toast({ title: "Created successfully" });
      }
      setOpen(false);
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
    } catch (e) {
      toast({ title: "Error", variant: "destructive" });
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure?")) {
      try {
        await deleteMut.mutateAsync({ id });
        toast({ title: "Deleted successfully" });
        queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
      } catch (e) {
        toast({ title: "Error", variant: "destructive" });
      }
    }
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Gallery Management</h1>
          <p className="text-muted-foreground mt-1">Upload and categorize photos.</p>
        </div>
        
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleOpenAdd} className="rounded-xl gap-2">
              <Plus className="w-4 h-4" /> Add Photo
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingId ? "Edit" : "Add"} Photo</DialogTitle>
            </DialogHeader>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
              <div>
                <label className="text-sm font-medium">Image URL</label>
                <Input {...form.register("imageUrl")} placeholder="https://..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Title</label>
                  <Input {...form.register("title")} />
                </div>
                <div>
                  <label className="text-sm font-medium">Category</label>
                  <Input {...form.register("category")} placeholder="Architecture, Event..." />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Description (optional)</label>
                <Textarea {...form.register("description")} rows={3} />
              </div>
              <Button type="submit" className="w-full" disabled={createMut.isPending || updateMut.isPending}>
                Save Photo
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
         <div className="flex justify-center py-20">
           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
         </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {gallery?.map((item) => (
            <div key={item.id} className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm group">
              <div className="aspect-[4/3] relative">
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <Button variant="secondary" size="icon" onClick={() => handleOpenEdit(item)} className="rounded-full">
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button variant="destructive" size="icon" onClick={() => handleDelete(item.id)} className="rounded-full">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="absolute top-2 left-2 bg-background/80 backdrop-blur-sm px-2 py-0.5 rounded text-xs font-bold text-primary">
                  {item.category}
                </div>
              </div>
              <div className="p-3">
                <h3 className="font-bold text-sm truncate">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
