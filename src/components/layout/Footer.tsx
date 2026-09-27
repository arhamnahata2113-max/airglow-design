import { Link } from "@tanstack/react-router";
import { Snowflake, Facebook, Instagram, Youtube, Linkedin, MapPin, Mail, Phone } from "lucide-react";
import { useAuth } from "@/lib/auth";

export function Footer() {
  const { user } = useAuth();
  return (
    <footer className="mt-24 border-t border-white/10 bg-black/40">
      <div className="mx-auto max-w-7xl px-4 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-1">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-[image:var(--gradient-brand)]">
              <Snowflake className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="text-base font-bold">FusionAircon</div>
              <div className="text-xs text-muted-foreground">Cooling Experts since 2008</div>
            </div>
          </Link>
          <p className="mt-4 text-sm text-muted-foreground max-w-xs">
            Multi-brand AC dealer, installer, and AMC partner. 40,000+ homes and 600+ commercial projects cooled.
          </p>
          <div className="flex gap-2 mt-4">
            {[Facebook, Instagram, Youtube, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-lg glass hover:bg-white/10 transition">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="text-sm font-semibold mb-3">Explore</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to={user ? "/account" : "/auth"} className="hover:text-foreground">{user ? "My Account" : "Sign in"}</Link></li>
            <li><Link to="/products" className="hover:text-foreground">All Products</Link></li>
            <li><Link to="/brands" className="hover:text-foreground">Brands</Link></li>
            <li><Link to="/services" className="hover:text-foreground">Services</Link></li>
            <li><Link to="/amc" className="hover:text-foreground">AMC Plans</Link></li>
            <li><Link to="/commercial" className="hover:text-foreground">Commercial Solutions</Link></li>
            <li><Link to="/projects" className="hover:text-foreground">Projects</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-sm font-semibold mb-3">Company</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-foreground">About Us</Link></li>
            <li><Link to="/gallery" className="hover:text-foreground">Gallery</Link></li>
            <li><Link to="/testimonials" className="hover:text-foreground">Testimonials</Link></li>
            <li><Link to="/blog" className="hover:text-foreground">Blog</Link></li>
            <li><Link to="/faq" className="hover:text-foreground">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-sm font-semibold mb-3">Reach us</div>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 mt-0.5 text-primary" /> 12 Green Park, New Delhi 110016</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 mt-0.5 text-primary" /> +91 99998 88877</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 mt-0.5 text-primary" /> hello@fusionaircon.in</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-5 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} FusionAircon Cooling Pvt Ltd. All rights reserved.</div>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-foreground">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-foreground">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
