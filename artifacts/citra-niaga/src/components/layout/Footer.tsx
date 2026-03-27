import { Link } from "wouter";
import { MapPin, Mail, Phone, Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background/80 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-serif text-2xl font-bold text-background mb-4">
              Citra Niaga
            </h3>
            <p className="text-background/60 mb-6 leading-relaxed max-w-sm">
              The cultural and commercial heart of Samarinda. Discover local crafts, 
              authentic culinary delights, and vibrant community events.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-background/10 rounded-full hover:bg-primary transition-colors text-background">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-background/10 rounded-full hover:bg-primary transition-colors text-background">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg text-background mb-4 tracking-wide">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/profile" className="hover:text-primary transition-colors">Profile & History</Link></li>
              <li><Link href="/gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
              <li><Link href="/kiosks" className="hover:text-primary transition-colors">Directory</Link></li>
              <li><Link href="/events" className="hover:text-primary transition-colors">Event Permits</Link></li>
              <li><Link href="/login" className="hover:text-primary transition-colors">Admin Login</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg text-background mb-4 tracking-wide">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                <span>Jl. Niaga Selatan, Pelabuhan, Kec. Samarinda Kota, Kota Samarinda, Kalimantan Timur 75112</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+62 811-2345-6789</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>info@citraniaga.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-background/50">
          <p>© {new Date().getFullYear()} Citra Niaga Samarinda. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <a href="#" className="hover:text-background transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-background transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
