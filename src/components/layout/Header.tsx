import { Link } from "@tanstack/react-router";
import { Menu, X, Snowflake, Sun, Moon, Phone, UserRound, LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/brands", label: "Brands" },
  { to: "/products", label: "Products" },
  { to: "/services", label: "Services" },
  { to: "/amc", label: "AMC" },
  { to: "/commercial", label: "Commercial" },
  { to: "/projects", label: "Projects" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(true);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    await navigate({ to: "/", replace: true });
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("light", !dark);
  }, [dark]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div
          className={`glass-strong rounded-2xl px-4 py-3 flex items-center justify-between transition-all ${
            scrolled ? "shadow-2xl" : ""
          }`}
        >
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-[image:var(--gradient-brand)] glow-ring">
              <Snowflake className="h-5 w-5 text-white" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-bold tracking-tight">FusionAircon</div>
              <div className="text-[10px] text-muted-foreground -mt-0.5">Cooling Experts</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeProps={{ className: "text-foreground bg-white/5" }}
                inactiveProps={{ className: "text-muted-foreground hover:text-foreground hover:bg-white/5" }}
                className="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDark((d) => !d)}
              aria-label="Toggle theme"
              className="hidden sm:grid h-9 w-9 place-items-center rounded-lg hover:bg-white/5"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            {user ? <div className="hidden md:flex items-center gap-1"><Link to="/account" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium glass hover:bg-white/10 transition"><UserRound className="h-3.5 w-3.5" /> Account</Link><button type="button" onClick={handleSignOut} aria-label="Sign out" className="grid h-9 w-9 place-items-center rounded-lg hover:bg-white/5"><LogOut className="h-4 w-4" /></button></div> : <Link
              to="/auth"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium glass hover:bg-white/10 transition"
            >
              <UserRound className="h-3.5 w-3.5" /> Sign in
            </Link>}
            <a
              href="tel:+919999888877"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-[image:var(--gradient-brand)] text-white hover:opacity-95 transition"
            >
              <Phone className="h-3.5 w-3.5" /> +91 99998 88877
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              className="lg:hidden grid h-9 w-9 place-items-center rounded-lg hover:bg-white/5"
              aria-label="Menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="lg:hidden mt-2 glass-strong rounded-2xl p-3"
            >
              <div className="grid grid-cols-2 gap-1">
                {nav.map((n) => (
                  <Link
                    key={n.to}
                    to={n.to}
                    onClick={() => setOpen(false)}
                    className="px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-white/5"
                  >
                    {n.label}
                  </Link>
                ))}
              </div>
              <a
                href="tel:+919999888877"
                className="mt-2 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium bg-[image:var(--gradient-brand)] text-white"
              >
                <Phone className="h-4 w-4" /> Call +91 99998 88877
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
