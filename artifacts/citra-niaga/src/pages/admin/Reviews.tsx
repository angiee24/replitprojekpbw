import { AdminLayout } from "@/components/layout/AdminLayout";
import { useListReviews, useDeleteReview } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trash2, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";

export default function AdminReviews() {
  const { data: reviews, isLoading } = useListReviews();
  const deleteMut = useDeleteReview();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const handleDelete = async (id: number) => {
    if (confirm("Delete this review permanently?")) {
      try {
        await deleteMut.mutateAsync({ id });
        toast({ title: "Review deleted" });
        queryClient.invalidateQueries({ queryKey: ["/api/reviews"] });
      } catch (e) {
        toast({ title: "Error", variant: "destructive" });
      }
    }
  };

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Visitor Reviews</h1>
        <p className="text-muted-foreground mt-1">Moderate feedback from your visitors.</p>
      </div>

      <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Visitor</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead className="w-1/2">Comment</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow><TableCell colSpan={5} className="text-center py-8">Loading...</TableCell></TableRow>
            ) : reviews?.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.visitorName}</TableCell>
                <TableCell>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3 h-3 ${i < item.rating ? 'text-accent fill-accent' : 'text-muted'}`} />
                    ))}
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground text-sm line-clamp-2 mt-2 border-0 border-b-0 border-t-0 bg-transparent shadow-none p-0 px-4 items-center flex">{item.comment}</TableCell>
                <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                  {item.visitDate ? format(new Date(item.visitDate), 'MMM d, yyyy') : 'N/A'}
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)}>
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {reviews?.length === 0 && (
              <TableRow><TableCell colSpan={5} className="text-center py-8 text-muted-foreground">No reviews yet.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </AdminLayout>
  );
}
