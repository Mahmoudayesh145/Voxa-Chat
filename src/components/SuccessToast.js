import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import useAuthStore from "../stores/useAuthStore";
import { useEffect } from "react";

const SuccessToast = () => {
  const { globalSuccess, clearSuccess } = useAuthStore();

  // Auto-dismiss the toast after 4 seconds
  useEffect(() => {
    if (globalSuccess) {
      const timer = setTimeout(() => {
        clearSuccess();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [globalSuccess, clearSuccess]);

  return (
    <AnimatePresence>
      {globalSuccess && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[150] w-full max-w-sm px-4 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 350, damping: 22 }}
            className="w-full bg-slate-950/85 backdrop-blur-2xl border border-emerald-500/20 rounded-2xl shadow-[0_20px_50px_rgba(16,185,129,0.25)] overflow-hidden pointer-events-auto relative"
          >
            {/* Top Electric Neo-Gradient Glow Bar */}
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 shadow-[0_1px_10px_rgba(45,212,191,0.8)]" />

            <div className="flex items-center gap-3.5 p-4 relative z-10">
              {/* Animated Icon with Multi-layered Radial Glow */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
                className="shrink-0 w-11 h-11 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-400/30 flex items-center justify-center relative shadow-[inset_0_1px_6px_rgba(16,185,129,0.3)]"
              >
                <CheckCircle2 className="text-emerald-400 w-6 h-6 drop-shadow-[0_0_6px_rgba(52,211,153,0.6)]" />
              </motion.div>

              {/* Text Container */}
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-black tracking-wide text-white mb-0.5 uppercase bg-gradient-to-r from-white to-slate-200 bg-clip-text">
                  Success
                </h4>
                <p className="text-xs font-medium text-emerald-200/80 leading-relaxed truncate">
                  {globalSuccess}
                </p>
              </div>

              {/* Close Button */}
              <button
                onClick={clearSuccess}
                className="shrink-0 p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-900 rounded-xl transition-all duration-200 border border-transparent hover:border-slate-800"
              >
                <X size={16} />
              </button>
            </div>
            
            {/* Smooth Linear Gradient Progress Bar */}
            <motion.div 
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ duration: 4, ease: "linear" }}
              className="h-1 bg-gradient-to-r from-emerald-500 to-teal-400 opacity-80"
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SuccessToast;