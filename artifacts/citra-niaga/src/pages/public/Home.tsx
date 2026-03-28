import { Link } from "wouter";
import { motion } from "framer-motion";
import { useVisitTracker } from "@/hooks/use-visit";
import { useGetStats, useListGallery, useListReviews } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { MapPin, Users, Store, Star, ArrowRight, Quote } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export default function Home() {
  useVisitTracker("home");
  const { data: stats } = useGetStats();
  const { data: galleryItems } = useListGallery();
  const { data: reviews } = useListReviews();

  const featuredGallery = galleryItems?.slice(0, 3) || [];
  const recentReviews = reviews?.slice(0, 3) || [];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* landing page hero bustling traditional Indonesian market warm lighting */}
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-banner.png`}
            alt="Citra Niaga" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-pattern opacity-10" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-2xl"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20">
              <MapPin className="w-4 h-4" />
              Samarinda, East Kalimantan
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-[1.1]">
              The Cultural <br/>
              <span className="text-primary italic font-serif">Heartbeat</span> of <br/>
              Samarinda
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Experience the vibrant blend of traditional crafts, authentic culinary delights, 
              and community spirit at Citra Niaga. An architectural marvel and cultural landmark.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-wrap gap-4">
              <Link href="/detail">
                <Button size="lg" className="rounded-full px-8 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/30">
                  Lihat Detail
                </Button>
              </Link>
              <Link href="/gallery">
                <Button size="lg" variant="outline" className="rounded-full px-8 bg-background/50 backdrop-blur-sm border-border hover:bg-background">
                  Explore Gallery
                </Button>
              </Link>
              <Link href="/profile">
                <Button size="lg" variant="outline" className="rounded-full px-8 bg-background/50 backdrop-blur-sm border-border hover:bg-background">
                  Our History
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-secondary text-secondary-foreground relative z-20 -mt-8 mx-4 md:mx-auto max-w-5xl rounded-3xl shadow-2xl overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-10 mix-blend-overlay" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-8 relative z-10">
          {[
            { label: "Daily Visitors", value: stats?.totalVisitors || "500+", icon: Users },
            { label: "Active Kiosks", value: stats?.totalKiosks || "120+", icon: Store },
            { label: "Visitor Reviews", value: stats?.totalReviews || "1k+", icon: Star },
            { label: "Avg Rating", value: stats?.averageRating?.toFixed(1) || "4.8", icon: Star },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="mx-auto w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-3">
                <stat.icon className="w-6 h-6 text-accent" />
              </div>
              <p className="text-3xl font-serif font-bold text-white mb-1">{stat.value}</p>
              <p className="text-sm text-secondary-foreground/80 font-medium uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-background relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10">
                {/* cultural architecture traditional indonesian roof texture */}
                <img 
                  src="https://pixabay.com/get/gbf80d26db5115993de244849eea0384c41b6c8b4239059f6c2ec9474d36bbe81fd06bde6bb8cd9f885bd9c96184a088933150023dfe7e8e3b17d4f23ec295fc4_1280.jpg"
                  alt="Citra Niaga Architecture" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-accent/20 rounded-full blur-3xl -z-10" />
              <div className="absolute -top-8 -left-8 w-48 h-48 bg-primary/20 rounded-full blur-3xl -z-10" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-primary font-semibold tracking-wider uppercase mb-3">About The Area</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">A Masterpiece of Urban Renewal</h3>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Awarded the prestigious Aga Khan Award for Architecture, Citra Niaga is more than just a commercial center. It is a symbol of successful urban integration where street vendors and permanent shops co-exist in harmony.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Stroll through the pedestrian-friendly plazas, admire the unique wooden roof structures inspired by traditional local architecture, and immerse yourself in the daily life of Samarinda.
              </p>
              <Link href="/profile" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-4 transition-all">
                Read full history <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Gallery */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-primary font-semibold tracking-wider uppercase mb-2">Glimpses</h2>
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Visual Journey</h3>
            </div>
            <Link href="/gallery">
              <Button variant="outline" className="hidden sm:flex rounded-full border-border">
                View All Photos
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredGallery.map((item, i) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 shadow-md">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>
                </div>
                <h4 className="font-serif font-bold text-xl text-foreground mb-1 group-hover:text-primary transition-colors">{item.title}</h4>
                {item.description && <p className="text-muted-foreground text-sm line-clamp-2">{item.description}</p>}
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 text-center sm:hidden">
            <Link href="/gallery">
              <Button variant="outline" className="rounded-full border-border w-full">
                View All Photos
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Snapshot */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/5 rounded-l-[100px] -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-primary font-semibold tracking-wider uppercase mb-2">Testimonials</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">What Visitors Say</h3>
            <p className="text-muted-foreground">Discover stories and experiences from people who have explored the vibrant corners of Citra Niaga.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentReviews.map((review, i) => (
              <motion.div 
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card p-8 rounded-3xl shadow-lg border border-border/50 relative"
              >
                <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10" />
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-accent fill-accent' : 'text-muted'}`} />
                  ))}
                </div>
                <p className="text-foreground/80 italic mb-6 relative z-10 leading-relaxed">"{review.comment}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {review.visitorName[0]}
                  </div>
                  <div>
                    <h5 className="font-bold text-foreground text-sm">{review.visitorName}</h5>
                    <p className="text-xs text-muted-foreground">Visitor</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
             <Link href="/reviews">
              <Button className="rounded-full px-8 bg-secondary hover:bg-secondary/90 text-white">
                Read More Reviews
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
