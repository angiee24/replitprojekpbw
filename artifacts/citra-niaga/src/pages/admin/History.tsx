import { useState } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { useListHistory, useCreateHistory, useUpdateHistory, useDeleteHistory, type CreateHistoryRequest } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Edit2, Trash2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

const formSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
  year: z.string().min(4).max(4),
  imageUrl: z.string().optional().nullable(),
});

export default function AdminHistory() {
  const { data: history, isLoading } = useListHistory();
  const createMut = useCreateHistory();
  const updateMut = useUpdateHistory();
  const deleteMut = useDeleteHistory();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { title: "", content: "", year: "", imageUrl: "" }
  });

  const handleOpenEdit = (item: any) => {
    setEditingId(item.id);
    form.reset({
      title: item.title,
      content: item.content,
      year: item.year,
      imageUrl: item.imageUrl || ""
    });
    setOpen(true);
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    form.reset({ title: "", content: "", year: "", imageUrl: "" });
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
      queryClient.invalidateQueries({ queryKey: ["/api/history"] });
    } catch (e) {
      toast({ title: "Error", variant: "destructive" });
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure?")) {
      try {
        await deleteMut.mutateAsync({ id });
        toast({ title: "Deleted successfully" });
        queryClient.invalidateQueries({ queryKey: ["/api/history"] });
      } catch (e) {
        toast({ title: "Error", variant: "destructive" });
      }
    }
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">History Data</h1>
          <p className="text-muted-foreground mt-1">Manage the timeline of Citra Niaga.</p>
        </div>
        
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleOpenAdd} className="rounded-xl gap-2">
              <Plus className="w-4 h-4" /> Add Entry
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>{editingId ? "Edit" : "Add"} History Entry</DialogTitle>
            </DialogHeader>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
              <div>
                <label className="text-sm font-medium">Year</label>
                <Input {...form.register("year")} placeholder="1987" />
              </div>
              <div>
                <label className="text-sm font-medium">Title</label>
                <Input {...form.register("title")} placeholder="Award Won" />
              </div>
              <div>
                <label className="text-sm font-medium">Content</label>
                <Textarea {...form.register("content")} rows={4} />
              </div>
              <div>
                <label className="text-sm font-medium">Image URL (optional)</label>
                <Input {...form.register("imageUrl")} placeholder="https://..." />
              </div>
              <Button type="submit" className="w-full" disabled={createMut.isPending || updateMut.isPending}>
                Save Changes
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="w-24">Year</TableHead>
              <TableHead>Title</TableHead>
              <TableHead className="hidden md:table-cell">Content Snippet</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow><TableCell colSpan={4} className="text-center py-8">Loading...</TableCell></TableRow>
            ) : history?.sort((a, b) => parseInt(a.year) - parseInt(b.year)).map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-bold text-primary">{item.year}</TableCell>
                <TableCell className="font-medium">{item.title}</TableCell>
                <TableCell className="hidden md:table-cell text-muted-foreground truncate max-w-[300px]">
                  {item.content}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" onClick={() => handleOpenEdit(item)}>
                      <Edit2 className="w-4 h-4 text-secondary" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)}>
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </AdminLayout>
  );
}
