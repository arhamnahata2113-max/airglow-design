import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  phone: z.string().trim().regex(/^[0-9+\-\s]{7,15}$/, "Enter a valid phone"),
  email: z.string().trim().email("Invalid email").max(120).optional().or(z.literal("")),
  city: z.string().trim().max(60).optional(),
  message: z.string().trim().max(500).optional(),
});

export function EnquiryDialog({
  open,
  onOpenChange,
  productName,
  title = "Get Best Price",
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  productName?: string;
  title?: string;
}) {
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd);
    // honeypot
    if (data._hp) return;
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    toast.success("Thanks! Our expert will call you within 15 minutes.");
    onOpenChange(false);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] grid place-items-center p-4 bg-black/70 backdrop-blur"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onOpenChange(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-title"
            initial={{ y: 24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl glass-strong p-6 relative"
          >
            <button
              onClick={() => onOpenChange(false)}
              className="absolute top-3 right-3 grid h-8 w-8 place-items-center rounded-lg hover:bg-white/10"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
            <h2 id="enquiry-title" className="text-xl font-bold">{title}</h2>
            {productName && (
              <p className="text-sm text-muted-foreground mt-1">
                For: <span className="text-foreground font-medium">{productName}</span>
              </p>
            )}
            <form onSubmit={onSubmit} className="mt-4 space-y-3">
              <input type="text" name="_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <input name="name" placeholder="Your name*" required maxLength={80} className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm" />
              <input name="phone" placeholder="Phone number*" required maxLength={15} className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm" />
              <input name="email" placeholder="Email (optional)" maxLength={120} className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm" />
              <input name="city" placeholder="City" maxLength={60} className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm" />
              <textarea name="message" rows={3} maxLength={500} placeholder="Requirement (rooms, tonnage, budget)..." className="w-full px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 outline-none focus:border-primary text-sm resize-none" />
              <button
                disabled={submitting}
                className="w-full py-2.5 rounded-lg text-sm font-semibold bg-[image:var(--gradient-brand)] text-white hover:opacity-95 disabled:opacity-60"
              >
                {submitting ? "Sending..." : "Get My Best Price"}
              </button>
              <p className="text-[11px] text-muted-foreground text-center">
                By submitting you agree to our Privacy Policy. We never share your details.
              </p>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
