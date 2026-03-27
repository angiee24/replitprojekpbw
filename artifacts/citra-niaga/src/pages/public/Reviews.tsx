import { useVisitTracker } from "@/hooks/use-visit";
import { useListReviews, useCreateReview } from "@workspace/api-client-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { Star, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

const reviewSchema = z.object({
  visitorName: z.string().min(2, "Name is too short").max(50),
  rating: z.number().min(1).max(5),
  comment: z.string().min(10, "Please write a slightly longer review").max(500),
  visitDate: z.string().optional()
});

type ReviewFormValues = z.infer<typeof reviewSchema>;

export default function Reviews() {
  useVisitTracker("reviews");
  const { data: reviews, isLoading } = useListReviews();
  const createMutation = useCreateReview();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      visitorName: "",
      rating: 5,
      comment: "",
      visitDate: new Date().toISOString().split('T')[0]
    }
  });

  const onSubmit = async (data: ReviewFormValues) => {
    try {
      await createMutation.mutateAsync({ data });
      toast({ title: "Success", description: "Review submitted successfully!" });
      form.reset({ visitorName: "", rating: 5, comment: "", visitDate: new Date().toISOString().split('T')[0] });
      queryClient.invalidateQueries({ queryKey: ["/api/reviews"] });
    } catch (e) {
      toast({ title: "Error", description: "Failed to submit review", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <div className="pt-32 pb-16 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Visitor Experiences</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Read what others have to say about their visit to Citra Niaga, or share your own experience.
          </p>
        </div>
      </div>

      <main className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Reviews List */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-2xl font-bold font-serif mb-6 flex items-center gap-2">
                <MessageSquare className="w-6 h-6 text-primary" />
                Recent Reviews
              </h2>
              
              {isLoading ? (
                <div className="flex justify-center py-10">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              ) : reviews?.length === 0 ? (
                <div className="text-center py-10 bg-card rounded-2xl border border-border">
                  <p className="text-muted-foreground">No reviews yet. Be the first to share!</p>
                </div>
              ) : (
                reviews?.map((review) => (
                  <div key={review.id} className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-secondary/10 text-secondary flex items-center justify-center font-bold">
                          {review.visitorName[0].toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-foreground">{review.visitorName}</p>
                          <p className="text-xs text-muted-foreground">
                            {review.visitDate ? format(new Date(review.visitDate), 'MMM d, yyyy') : 'Recent Visit'}
                          </p>
                        </div>
                      </div>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-accent fill-accent' : 'text-muted'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-foreground/80 leading-relaxed">{review.comment}</p>
                  </div>
                ))
              )}
            </div>

            {/* Write a Review Form */}
            <div>
              <div className="bg-card p-6 md:p-8 rounded-3xl shadow-xl border border-border sticky top-24">
                <h3 className="text-xl font-bold font-serif mb-6">Write a Review</h3>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField control={form.control} name="visitorName" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Name</FormLabel>
                        <FormControl><Input placeholder="John Doe" {...field} className="bg-background" /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    
                    <FormField control={form.control} name="rating" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Rating</FormLabel>
                        <FormControl>
                          <div className="flex gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => field.onChange(star)}
                                className="focus:outline-none transition-transform hover:scale-110"
                              >
                                <Star className={`w-8 h-8 ${star <= field.value ? 'text-accent fill-accent' : 'text-muted stroke-muted-foreground'}`} />
                              </button>
                            ))}
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <FormField control={form.control} name="visitDate" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Date of Visit</FormLabel>
                        <FormControl><Input type="date" {...field} className="bg-background" /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <FormField control={form.control} name="comment" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Experience</FormLabel>
                        <FormControl><Textarea placeholder="What did you love about Citra Niaga?" rows={4} {...field} className="bg-background resize-none" /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <Button type="submit" className="w-full rounded-xl bg-primary hover:bg-primary/90 mt-2" disabled={createMutation.isPending}>
                      {createMutation.isPending ? "Submitting..." : "Submit Review"}
                    </Button>
                  </form>
                </Form>
              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
