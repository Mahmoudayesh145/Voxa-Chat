import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, X } from "lucide-react";
import useAuthStore from "../stores/useAuthStore";

const ErrorModal = () => {
  const { globalError, clearError } = useAuthStore();

  return (
    <AnimatePresence>
      {globalError && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={clearError}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 30 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative w-full max-w-sm bg-slate-900/90 backdrop-blur-xl border border-red-500/30 rounded-3xl shadow-[0_0_50px_rgba(239,68,68,0.2)] overflow-hidden"
          >
            {/* Top Red Glow */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-rose-400 shadow-[0_0_20px_rgba(239,68,68,0.8)]" />

            <div className="p-6 flex flex-col items-center text-center">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4 shadow-inner"
              >
                <AlertCircle className="text-red-400 w-8 h-8" />
              </motion.div>

              <h3 className="text-xl font-bold text-white mb-2">Oops! Something went wrong</h3>
              <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                {globalError}
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={clearError}
                className="w-full py-3 bg-gradient-to-r from-red-600 to-rose-500 hover:from-red-500 hover:to-rose-400 text-white font-bold rounded-xl shadow-lg shadow-red-500/20 transition-all"
              >
                Got it, try again
              </motion.button>
            </div>

            {/* Close X icon */}
            <button
              onClick={clearError}
              className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ErrorModal;
