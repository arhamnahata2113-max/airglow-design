import { MessageCircle, Phone } from "lucide-react";
import { motion } from "motion/react";

export function StickyContact() {
  return (
    <div className="fixed z-40 bottom-4 right-4 flex flex-col gap-2">
      <motion.a
        href="https://wa.me/919999888877?text=Hi%20FusionAircon%2C%20I%27d%20like%20a%20quote"
        target="_blank"
        rel="noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, type: "spring" }}
        whileHover={{ scale: 1.08 }}
        className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-2xl"
        aria-label="WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </motion.a>
      <motion.a
        href="tel:+919999888877"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.55, type: "spring" }}
        whileHover={{ scale: 1.08 }}
        className="grid h-14 w-14 place-items-center rounded-full bg-[image:var(--gradient-brand)] text-white shadow-2xl glow-ring"
        aria-label="Call"
      >
        <Phone className="h-6 w-6" />
      </motion.a>
    </div>
  );
}
