import { useVisitTracker } from "@/hooks/use-visit";
import { useListEvents } from "@workspace/api-client-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MapPin, Phone, Mail, Calendar, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Events() {
  useVisitTracker("events");
  const { data: eventInfo, isLoading } = useListEvents();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <div className="pt-32 pb-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-10 mix-blend-overlay" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <Calendar className="w-16 h-16 mx-auto mb-6 opacity-80" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Host Your Event</h1>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            Citra Niaga's open plazas provide the perfect backdrop for cultural performances, exhibitions, and community gatherings.
          </p>
        </div>
      </div>

      <main className="flex-1 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              
              <div className="lg:col-span-2 space-y-8">
                <div>
                  <h2 className="text-3xl font-serif font-bold mb-6">Permit Guidelines</h2>
                  <div className="space-y-4">
                    {eventInfo?.guidelines.map((guideline, i) => (
                      <div key={i} className="flex gap-4 p-4 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-shadow">
                        <div className="shrink-0 mt-0.5">
                          <CheckCircle2 className="w-6 h-6 text-secondary" />
                        </div>
                        <p className="text-foreground leading-relaxed">{guideline}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-accent/10 border border-accent/20 rounded-2xl p-6 mt-8">
                  <h3 className="font-bold text-lg mb-2 text-accent-foreground">Important Note</h3>
                  <p className="text-muted-foreground text-sm">
                    All event proposals are subject to review by the management board to ensure they align with the cultural and commercial values of Citra Niaga. Please submit applications at least 14 days prior to your intended event date.
                  </p>
                </div>
              </div>

              <div>
                <div className="sticky top-28">
                  <Card className="border-border shadow-xl overflow-hidden">
                    <div className="h-2 bg-gradient-to-r from-primary to-secondary" />
                    <CardContent className="p-8">
                      <h3 className="font-serif text-2xl font-bold mb-6">Management Office</h3>
                      
                      <div className="space-y-6">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-full bg-primary/10 text-primary shrink-0">
                            <MapPin className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-bold text-sm mb-1 text-foreground">Address</p>
                            <p className="text-muted-foreground text-sm leading-relaxed">{eventInfo?.address}</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-full bg-secondary/10 text-secondary shrink-0">
                            <Phone className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-bold text-sm mb-1 text-foreground">Phone</p>
                            <p className="text-muted-foreground text-sm">{eventInfo?.contactPhone}</p>
                            <p className="text-xs text-muted-foreground mt-1">Mon-Fri, 08:00 - 16:00</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-full bg-accent/20 text-accent shrink-0">
                            <Mail className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-bold text-sm mb-1 text-foreground">Email</p>
                            <p className="text-muted-foreground text-sm">{eventInfo?.contactEmail}</p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 pt-6 border-t border-border">
                        <p className="text-sm font-bold text-foreground mb-2">Contact Person:</p>
                        <p className="text-primary font-medium">{eventInfo?.contactName}</p>
                        <p className="text-xs text-muted-foreground">Event Coordinator</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
