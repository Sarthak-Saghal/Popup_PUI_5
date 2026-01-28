import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert, Lock, X, Fingerprint } from "lucide-react";

// Ultra‑futuristic Cyber Security Alert Popup
// Usage:
// <CyberSecurityAlertPopup open={open} onClose={() => setOpen(false)} />

export default function CyberSecurityAlertPopup({ open, onClose }) {
  // ESC close
  useEffect(() => {
    const handler = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Scroll lock
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 60, scale: 0.8, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 60, scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", damping: 22, stiffness: 260 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-[2rem]
            bg-gradient-to-br from-[#0b1220] via-[#05070d] to-black
            border border-red-500/30 p-8 text-center
            shadow-[0_0_80px_rgba(239,68,68,0.45)]"
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-red-400 hover:text-white transition"
            >
              <X />
            </button>

            {/* Animated grid background */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,0,0,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,0,0,0.15) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            {/* Radar pulse */}
            <motion.div
              animate={{ scale: [1, 1.6], opacity: [0.35, 0] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="absolute inset-0 rounded-full bg-red-500/10 blur-3xl"
            />

            {/* Scanning line */}
            <motion.div
              animate={{ y: ["-100%", "120%"] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-60"
            />

            {/* Icon core */}
            <div className="relative mx-auto mb-6 flex h-28 w-28 items-center justify-center">
              <motion.div
                animate={{ rotate: [0, -12, 12, -12, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1.5 }}
                className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full
                bg-gradient-to-br from-red-400 to-red-600
                shadow-[0_0_45px_rgba(239,68,68,0.9)]"
              >
                <ShieldAlert className="h-10 w-10 text-black" />
              </motion.div>

              {/* Orbit ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-red-500/40"
              />
            </div>

            {/* Glitch title */}
            <h2 className="relative text-2xl font-black tracking-widest text-white">
              SECURITY <span className="text-red-400">ALERT</span>
            </h2>

            <p className="mt-3 text-zinc-400 text-sm leading-relaxed">
              Suspicious login attempt detected from an unknown device. Your account protection has been temporarily elevated.
            </p>

            {/* Info card */}
            <div className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-left text-sm text-red-300 backdrop-blur-md">
              <div className="flex items-center gap-2 mb-2">
                <Lock size={16} />
                <span className="font-semibold">Action required</span>
              </div>
              Verify your identity or change your password immediately.
            </div>

            {/* Biometric section */}
            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-zinc-400">
              <Fingerprint size={16} className="text-red-400" />
              Biometric verification available
            </div>

            {/* Buttons */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                onClick={onClose}
                className="rounded-xl border border-white/10 py-3 text-white hover:bg-white/5 transition"
              >
                Ignore
              </button>
              <button
                onClick={onClose}
                className="rounded-xl bg-gradient-to-r from-red-500 to-red-400 py-3 font-bold text-black
                hover:from-red-400 hover:to-red-300 transition shadow-[0_0_25px_rgba(239,68,68,0.6)]"
              >
                Secure Now
              </button>
            </div>

            {/* Footer status dots */}
            <div className="mt-6 flex justify-center gap-1">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.15 }}
                  className="h-1 w-1 rounded-full bg-red-500"
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
