import { useState } from "react";
import { useVisitTracker } from "@/hooks/use-visit";
import { useListGallery } from "@workspace/api-client-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion, AnimatePresence } from "framer-motion";

export default function Gallery() {
  useVisitTracker("gallery");
  const { data: items, isLoading } = useListGallery();
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...Array.from(new Set(items?.map(i => i.category) || []))];
  
  const filteredItems = filter === "All" 
    ? items 
    : items?.filter(item => item.category === filter);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <div className="pt-32 pb-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Gallery</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Explore the vibrant atmosphere, architectural beauty, and daily life at Citra Niaga through our visual collection.
          </p>
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === cat 
                    ? "bg-primary text-primary-foreground shadow-md" 
                    : "bg-card text-foreground hover:bg-muted border border-border"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
              <AnimatePresence>
                {filteredItems?.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="break-inside-avoid relative group rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow bg-card"
                  >
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="w-full h-auto object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                      <span className="text-primary text-xs font-bold uppercase tracking-wider mb-2">{item.category}</span>
                      <h3 className="text-white font-serif text-xl font-bold mb-1">{item.title}</h3>
                      {item.description && <p className="text-white/80 text-sm line-clamp-3">{item.description}</p>}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {filteredItems?.length === 0 && (
                <div className="col-span-full py-20 text-center text-muted-foreground">
                  No images found for this category.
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
