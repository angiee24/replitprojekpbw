import { useState } from "react";
import { useVisitTracker } from "@/hooks/use-visit";
import { useListKiosks } from "@workspace/api-client-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Store, Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function Kiosks() {
  useVisitTracker("kiosks");
  const { data: kiosks, isLoading } = useListKiosks();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");

  const businessTypes = ["All", ...Array.from(new Set(kiosks?.map(k => k.businessType) || []))];

  const filtered = kiosks?.filter(k => {
    const matchesSearch = k.name.toLowerCase().includes(search.toLowerCase()) || 
                          k.description?.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === "All" || k.businessType === typeFilter;
    return matchesSearch && matchesType && k.isActive;
  });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <div className="pt-32 pb-12 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Shop Directory</h1>
            <p className="text-muted-foreground">
              Find local crafts, traditional souvenirs, culinary delights, and services at Citra Niaga.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto bg-card p-2 rounded-2xl shadow-md border border-border">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input 
                placeholder="Search shops or products..." 
                className="pl-12 border-0 bg-transparent shadow-none focus-visible:ring-0 text-base"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="w-px bg-border hidden md:block my-2" />
            <div className="flex overflow-x-auto pb-2 md:pb-0 scrollbar-hide shrink-0 md:max-w-[400px]">
               {businessTypes.map(type => (
                 <button
                   key={type}
                   onClick={() => setTypeFilter(type)}
                   className={`px-4 py-2 mx-1 whitespace-nowrap rounded-xl text-sm font-medium transition-colors ${
                     typeFilter === type ? "bg-primary text-white" : "hover:bg-muted text-foreground/70"
                   }`}
                 >
                   {type}
                 </button>
               ))}
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered?.map((kiosk, i) => (
                <motion.div
                  key={kiosk.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-shadow group flex flex-col"
                >
                  <div className="h-48 bg-muted relative overflow-hidden">
                    <img 
                      src={`${import.meta.env.BASE_URL}images/kiosk-placeholder.png`} 
                      alt="Shop" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                    />
                    <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm uppercase tracking-wide">
                      {kiosk.businessType}
                    </div>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
                      <Store className="w-5 h-5 text-primary" />
                      {kiosk.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 flex-1 line-clamp-3">
                      {kiosk.description || "No description available."}
                    </p>
                    
                    <div className="space-y-2 mt-auto pt-4 border-t border-border">
                      <div className="flex items-center gap-2 text-sm text-foreground/80">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span>{kiosk.location}</span>
                      </div>
                      {kiosk.contactPhone && (
                        <div className="flex items-center gap-2 text-sm text-foreground/80">
                          <Phone className="w-4 h-4 text-muted-foreground" />
                          <span>{kiosk.contactPhone}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {filtered?.length === 0 && (
                <div className="col-span-full py-20 text-center">
                  <Store className="w-12 h-12 text-muted mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-2">No shops found</h3>
                  <p className="text-muted-foreground">Try adjusting your search or filters.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
