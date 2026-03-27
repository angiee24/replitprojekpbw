import { useVisitTracker } from "@/hooks/use-visit";
import { useListHistory } from "@workspace/api-client-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { MapPin, Clock, Trophy } from "lucide-react";

export default function Profile() {
  useVisitTracker("profile");
  const { data: history, isLoading } = useListHistory();

  // Sort history by year
  const sortedHistory = history?.sort((a, b) => parseInt(a.year) - parseInt(b.year)) || [];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      {/* Header */}
      <div className="pt-32 pb-16 bg-secondary text-secondary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-10" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-white">History & Profile</h1>
          <p className="text-lg md:text-xl text-white/80 leading-relaxed">
            The story of how a slum area transformed into an internationally recognized commercial and cultural hub.
          </p>
        </div>
      </div>

      <main className="flex-1 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Quick Facts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <div className="bg-card p-8 rounded-3xl shadow-lg border border-border text-center">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                <MapPin className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-xl mb-2">Strategic Location</h3>
              <p className="text-muted-foreground text-sm">Situated in the heart of Samarinda near the Mahakam River port.</p>
            </div>
            <div className="bg-card p-8 rounded-3xl shadow-lg border border-border text-center">
              <div className="w-14 h-14 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4 text-accent">
                <Trophy className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-xl mb-2">Aga Khan Award</h3>
              <p className="text-muted-foreground text-sm">Recognized globally in 1989 for architectural excellence and urban integration.</p>
            </div>
            <div className="bg-card p-8 rounded-3xl shadow-lg border border-border text-center">
              <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-secondary">
                <Clock className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-xl mb-2">Built in 1987</h3>
              <p className="text-muted-foreground text-sm">Designed by architect Antonio Ismael to accommodate both street vendors and shops.</p>
            </div>
          </div>

          {/* Timeline */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-center mb-16">The Journey of Citra Niaga</h2>
            
            {isLoading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : (
              <div className="relative border-l-4 border-primary/20 ml-4 md:ml-0 md:left-1/2 md:-translate-x-2 space-y-16">
                {sortedHistory.map((entry, index) => (
                  <motion.div 
                    key={entry.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className={`relative pl-8 md:pl-0 md:w-1/2 ${
                      index % 2 === 0 ? "md:pr-12 md:text-right md:ml-auto md:mr-0" : "md:pl-12 md:ml-0"
                    }`}
                    style={index % 2 === 0 ? { left: 'auto', right: '50%' } : { left: '50%', right: 'auto' }}
                  >
                    {/* Timeline dot */}
                    <div className="absolute w-8 h-8 bg-background border-4 border-primary rounded-full left-[-20px] md:left-[-16px] top-1 z-10" 
                         style={index % 2 === 0 ? { md: { left: 'auto', right: '-16px' } } : {}}
                    />
                    
                    <div className="bg-card p-6 rounded-2xl shadow-md border border-border hover:shadow-xl transition-shadow">
                      <span className="inline-block px-3 py-1 bg-primary/10 text-primary font-bold rounded-full mb-3">
                        {entry.year}
                      </span>
                      <h3 className="text-2xl font-serif font-bold mb-3">{entry.title}</h3>
                      <p className="text-muted-foreground leading-relaxed mb-4">{entry.content}</p>
                      
                      {entry.imageUrl && (
                        <div className="mt-4 rounded-xl overflow-hidden shadow-sm aspect-video">
                          <img src={entry.imageUrl} alt={entry.title} className="w-full h-full object-cover" />
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
