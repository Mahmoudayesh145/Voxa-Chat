import { useState } from "react";
import { Link } from "react-router-dom";
import useAuthStore from "../stores/useAuthStore";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, Loader2, LogIn } from "lucide-react";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { login, isLoggingIn, setGlobalError } = useAuthStore();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!/\S+@\S+\.\S+/.test(formData.email)) {
      setGlobalError("Please enter a valid email address");
      return;
    }
    if(!formData.password) {
      setGlobalError("Password is required");
      return;
    }
    await login(formData);
  };

  // Orchestration variants
  const formContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 140, damping: 14 },
    },
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto z-10 pt-8 pb-12 relative px-4">
      
      {/* Dynamic Background Light Blur Flare */}
      <div className="absolute -z-10 w-[500px] h-[500px] bg-gradient-to-tr from-cyan-500/10 to-purple-500/10 rounded-full blur-[80px] opacity-70 animate-pulse pointer-events-none" />

      {/* Main Animated Structural Card */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 16 }}
        className="w-full bg-slate-900/70 backdrop-blur-3xl border border-slate-700/40 p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.4)] relative overflow-hidden group"
      >
        {/* Hyper-Catchy Ambient Aurora Top Glow */}
        <div className="absolute top-0 left-0 w-full flex justify-center pointer-events-none">
          <motion.div 
            animate={{ 
              opacity: [0.4, 0.9, 0.4],
              scaleX: [0.8, 1.05, 0.8],
              background: [
                "linear-gradient(to right, transparent, rgba(6, 182, 212, 0.8), transparent)",
                "linear-gradient(to right, transparent, rgba(168, 85, 247, 0.8), transparent)",
                "linear-gradient(to right, transparent, rgba(6, 182, 212, 0.8), transparent)"
              ]
            }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="w-4/5 h-[2px] relative"
          >
            <div className="absolute inset-0 bg-inherit blur-[6px] scale-y-[4] opacity-70" />
            <div className="absolute inset-0 bg-inherit blur-[2px] scale-y-[2]" />
          </motion.div>
        </div>

        {/* LEFT COLUMN: FORM */}
        <div className="w-full flex flex-col items-center justify-center relative z-10">
          {/* Header Branding Panel */}
          <div className="text-center mb-8">
            {/* SMOOTH FLOATING ICON: Looping up/down translation sequence */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.1, rotate: 5, transition: { duration: 0.2 } }}
              className="w-16 h-16 bg-gradient-to-tr from-cyan-500 via-cyan-400 to-purple-500 rounded-2xl mx-auto flex items-center justify-center mb-5 shadow-xl shadow-cyan-500/30 cursor-grab active:cursor-grabbing relative z-10"
            >
              <LogIn className="text-white w-8 h-8" />
              <div className="absolute inset-0 bg-cyan-400/20 blur-md rounded-2xl -z-10 animate-pulse" />
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-white to-purple-400 tracking-tight"
            >
              Welcome Back
            </motion.h1>
            <p className="text-slate-400 mt-2 text-sm tracking-wide">Sign in to continue chatting</p>
          </div>

          {/* Input Interactive Element Grid Stack */}
          <motion.form 
            variants={formContainerVariants}
            initial="hidden"
            animate="visible"
            onSubmit={handleSubmit} 
            className="space-y-5 w-full max-w-md"
          >
            {/* Email Field Row */}
            <motion.div variants={itemVariants} className="space-y-1.5 group/field">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 ml-1 block transition-colors group-focus-within/field:text-cyan-400">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 transition-colors group-focus-within/field:text-cyan-400 z-10">
                  <Mail size={18} />
                </div>
                <motion.input
                  whileHover={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  name="email"
                  type="email"
                  required
                  placeholder="john@example.com"
                  className="w-full pl-11 pr-4 py-3 bg-slate-800/40 border border-slate-700/60 rounded-xl focus:ring-4 focus:ring-cyan-500/20 focus:border-cyan-400 outline-none text-white transition-all duration-200 placeholder:text-slate-500 relative z-0 shadow-inner"
                  onChange={handleChange}
                />
              </div>
            </motion.div>

            {/* Password Field Row */}
            <motion.div variants={itemVariants} className="space-y-1.5 group/field">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 ml-1 block transition-colors group-focus-within/field:text-cyan-400">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 transition-colors group-focus-within/field:text-cyan-400 z-10">
                  <Lock size={18} />
                </div>
                <motion.input
                  whileHover={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  name="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 bg-slate-800/40 border border-slate-700/60 rounded-xl focus:ring-4 focus:ring-cyan-500/20 focus:border-cyan-400 outline-none text-white transition-all duration-200 placeholder:text-slate-500 relative z-0 shadow-inner"
                  onChange={handleChange}
                />
              </div>
            </motion.div>

            {/* Action Submission Trigger Button */}
            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.025, boxShadow: "0 12px 30px -5px rgba(6, 182, 212, 0.45)" }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold rounded-xl shadow-lg shadow-cyan-500/20 transition-all duration-200 flex justify-center items-center gap-2.5 mt-8 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <AnimatePresence mode="wait">
                {isLoggingIn ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-2"
                  >
                    <Loader2 size={20} className="animate-spin text-white" />
                    <span className="tracking-wide">Signing In...</span>
                  </motion.div>
                ) : (
                  <motion.span
                    key="idle"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="tracking-wide"
                  >
                    Sign In
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.form>

          {/* Footer Navigation Link Segment */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-6 text-center text-sm text-slate-400"
          >
            Don't have an account?{" "}
            <Link to="/signup" className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors duration-200 relative inline-block group/link">
              Create one here
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-cyan-400 group-hover/link:w-full transition-all duration-300" />
            </Link>
          </motion.div>
        </div>

      </motion.div>
    </div>
  );
}