import { useState } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { useListKiosks, useCreateKiosk, useUpdateKiosk, useDeleteKiosk } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Plus, Edit2, Trash2 } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

const formSchema = z.object({
  name: z.string().min(1),
  businessType: z.string().min(1),
  location: z.string().min(1),
  description: z.string().optional().nullable(),
  contactPhone: z.string().optional().nullable(),
  isActive: z.boolean().default(true)
});

export default function AdminKiosks() {
  const { data: kiosks, isLoading } = useListKiosks();
  const createMut = useCreateKiosk();
  const updateMut = useUpdateKiosk();
  const deleteMut = useDeleteKiosk();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", businessType: "", location: "", description: "", contactPhone: "", isActive: true }
  });

  const handleOpenEdit = (item: any) => {
    setEditingId(item.id);
    form.reset({
      name: item.name,
      businessType: item.businessType,
      location: item.location,
      description: item.description || "",
      contactPhone: item.contactPhone || "",
      isActive: item.isActive
    });
    setOpen(true);
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    form.reset({ name: "", businessType: "", location: "", description: "", contactPhone: "", isActive: true });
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
      queryClient.invalidateQueries({ queryKey: ["/api/kiosks"] });
    } catch (e) {
      toast({ title: "Error", variant: "destructive" });
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure?")) {
      try {
        await deleteMut.mutateAsync({ id });
        toast({ title: "Deleted successfully" });
        queryClient.invalidateQueries({ queryKey: ["/api/kiosks"] });
      } catch (e) {
        toast({ title: "Error", variant: "destructive" });
      }
    }
  };

  const toggleStatus = async (item: any) => {
    try {
      await updateMut.mutateAsync({ 
        id: item.id, 
        data: { ...item, isActive: !item.isActive } 
      });
      queryClient.invalidateQueries({ queryKey: ["/api/kiosks"] });
    } catch (e) {
      toast({ title: "Error updating status", variant: "destructive" });
    }
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Kiosk Directory</h1>
          <p className="text-muted-foreground mt-1">Manage shop tenants and units.</p>
        </div>
        
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleOpenAdd} className="rounded-xl gap-2">
              <Plus className="w-4 h-4" /> Add Kiosk
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>{editingId ? "Edit" : "Add"} Kiosk</DialogTitle>
            </DialogHeader>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Shop Name</label>
                  <Input {...form.register("name")} />
                </div>
                <div>
                  <label className="text-sm font-medium">Type (e.g. Craft, Food)</label>
                  <Input {...form.register("businessType")} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Location</label>
                  <Input {...form.register("location")} placeholder="Block A-12" />
                </div>
                <div>
                  <label className="text-sm font-medium">Contact Phone</label>
                  <Input {...form.register("contactPhone")} />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Description</label>
                <Textarea {...form.register("description")} rows={3} />
              </div>
              <div className="flex items-center gap-2 py-2">
                <Controller
                  name="isActive"
                  control={form.control}
                  render={({ field }) => (
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  )}
                />
                <label className="text-sm font-medium">Active (Visible on public site)</label>
              </div>
              <Button type="submit" className="w-full" disabled={createMut.isPending || updateMut.isPending}>
                Save Kiosk
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Shop Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow><TableCell colSpan={5} className="text-center py-8">Loading...</TableCell></TableRow>
            ) : kiosks?.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell><span className="px-2 py-1 bg-secondary/10 text-secondary text-xs rounded-full">{item.businessType}</span></TableCell>
                <TableCell className="text-muted-foreground">{item.location}</TableCell>
                <TableCell>
                  <Switch 
                    checked={item.isActive} 
                    onCheckedChange={() => toggleStatus(item)} 
                  />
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
