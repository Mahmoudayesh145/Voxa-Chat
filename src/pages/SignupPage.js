import { useState } from "react";
import { Link } from "react-router-dom";
import useAuthStore from "../stores/useAuthStore";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, Lock, Camera, CheckCircle2, ImagePlus, Loader2 } from "lucide-react";
import AnimatedSignupCover from "../components/AnimatedSignupCover";

export default function SignupPage() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    uploadAvatar: false,
    avatar: null,
  });

  const { signup, isSigningUp } = useAuthStore();
  const {setGlobalError } = useAuthStore();
  const [avatarPreview, setAvatarPreview] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, avatar: file });
      const reader = new FileReader();
      reader.onloadend = () => setAvatarPreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setFormData({ ...formData, avatar: null });
      setAvatarPreview(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    // validations
    if(formData.username.trim().length < 3) {
      setGlobalError("Username must be at least 3 characters long");
      return;
    }
    if(!/\S+@\S+\.\S+/.test(formData.email)) {
      setGlobalError("Please enter a valid email address");
      return;
    }
    if(formData.password.length < 6) {
      setGlobalError("Password must be at least 6 characters long");
      return;
    }
    data.append("username", formData.username);
    data.append("email", formData.email);
    data.append("password", formData.password);
    data.append("uploadAvatar", formData.uploadAvatar);

    if (formData.uploadAvatar && formData.avatar) {
      data.append("avatar", formData.avatar);
    }
    await signup(data);
  };

 // Orchestration variants for a staggered entrance layout
  const formContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06, // Slightly faster cascade for snappier feel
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
    <div className="flex items-center justify-center w-full max-w-5xl mx-auto z-10 pt-8 pb-12 relative px-4">
      
      {/* Dynamic Background Light Blur Flare */}
      <div className="absolute -z-10 w-[500px] h-[500px] bg-gradient-to-tr from-cyan-500/10 to-purple-500/10 rounded-full blur-[80px] opacity-70 animate-pulse pointer-events-none" />

      {/* Main Animated Structural Card - Two Columns */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 16 }}
        className="w-full bg-slate-900/70 backdrop-blur-3xl border border-slate-700/40 p-0 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.4)] relative overflow-hidden group flex flex-col md:flex-row items-stretch min-h-[600px]"
      >
      {/* Hyper-Catchy Ambient Aurora Top Glow */}
      <div className="absolute top-0 left-0 w-full flex justify-center pointer-events-none">
        {/* The Main Shifting Light Source */}
        <motion.div 
          animate={{ 
            opacity: [0.4, 0.9, 0.4],
            scaleX: [0.8, 1.05, 0.8],
            background: [
              "linear-gradient(to right, transparent, rgba(6, 182, 212, 0.8), transparent)", // Cyan
              "linear-gradient(to right, transparent, rgba(168, 85, 247, 0.8), transparent)", // Purple
              "linear-gradient(to right, transparent, rgba(6, 182, 212, 0.8), transparent)"  // Back to Cyan
            ]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 5, 
            ease: "easeInOut" 
          }}
          className="w-4/5 h-[2px] relative"
        >
          {/* 🌟 THE SECRET CATCHY TRICK: An atmospheric blur node behind the line */}
          <div className="absolute inset-0 bg-inherit blur-[6px] scale-y-[4] opacity-70" />
          <div className="absolute inset-0 bg-inherit blur-[2px] scale-y-[2]" />
        </motion.div>
      </div>

        {/* LEFT COLUMN: FORM */}
        <div className="w-full md:w-1/2 flex flex-col items-center justify-center relative p-8 md:pr-12 py-10 z-10">
        <div className="text-center mb-8">
          {/* SMOOTH FLOATING ICON: Looping up/down translation sequence */}
          <motion.div 
            animate={{ 
              y: [0, -10, 0],
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            whileHover={{ scale: 1.1, rotate: 5, transition: { duration: 0.2 } }}
            className="w-16 h-16 bg-gradient-to-tr from-cyan-500 via-cyan-400 to-purple-500 rounded-2xl mx-auto flex items-center justify-center mb-5 shadow-xl shadow-cyan-500/30 cursor-grab active:cursor-grabbing relative z-10"
          >
            <User className="text-white w-8 h-8" />
            <div className="absolute inset-0 bg-cyan-400/20 blur-md rounded-2xl -z-10 animate-pulse" />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-white to-purple-400 tracking-tight"
          >
            Create Account
          </motion.h1>
          <p className="text-slate-400 mt-2 text-sm tracking-wide">Join the chat and connect with others</p>
        </div>

        {/* Input Interactive Element Grid Stack */}
        <motion.form 
          variants={formContainerVariants}
          initial="hidden"
          animate="visible"
          onSubmit={handleSubmit} 
          className="space-y-5"
        >
          {/* Username Field Row */}
          <motion.div variants={itemVariants} className="space-y-1.5 group/field">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 ml-1 block transition-colors group-focus-within/field:text-cyan-400">Username</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 transition-colors group-focus-within/field:text-cyan-400 z-10">
                <User size={18} />
              </div>

              <motion.input
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                name="username"
                type="text"
                required
                placeholder="John Doe"
                className="w-full pl-11 pr-4 py-3 bg-slate-800/40 border border-slate-700/60 rounded-xl focus:ring-4 focus:ring-cyan-500/20 focus:border-cyan-400 outline-none text-white transition-all duration-200 placeholder:text-slate-500 relative z-0 shadow-inner"
                onChange={handleChange}
              />
            </div>
          </motion.div>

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

          {/* Upload Avatar Custom Toggle Switch Row */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ scale: 1.02, backgroundColor: "rgba(30, 41, 59, 0.7)", borderColor: "rgba(34, 211, 238, 0.3)" }}
            whileTap={{ scale: 0.99 }}
            className="flex items-center gap-3 p-3.5 bg-slate-800/30 rounded-xl border border-slate-700/50 cursor-pointer select-none transition-all duration-200" 
            onClick={() => setFormData({ ...formData, uploadAvatar: !formData.uploadAvatar })}
          >
            {/* Smooth Checkbox Animation Node */}
            <motion.div 
              animate={{ 
                backgroundColor: formData.uploadAvatar ? "#06b6d4" : "rgba(51, 65, 85, 0.6)",
                scale: formData.uploadAvatar ? [1, 1.2, 1] : 1
              }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="w-5 h-5 rounded-md flex items-center justify-center text-white shadow-md shadow-cyan-500/10"
            >
              <AnimatePresence mode="popLayout">
                {formData.uploadAvatar && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 12 }}
                  >
                    <CheckCircle2 size={14} strokeWidth={3} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
            
            <span className="text-sm text-slate-300 font-medium flex-1">I want to upload a profile picture</span>
            <ImagePlus size={18} className={formData.uploadAvatar ? "text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" : "text-slate-500"} />
          </motion.div>

          {/* Expandable Media Uploader Container Node */}
          <AnimatePresence initial={false}>
            {formData.uploadAvatar && (
              <motion.div
                initial={{ height: 0, opacity: 0, y: -15, scale: 0.95 }}
                animate={{ 
                  height: "auto", 
                  opacity: 1, 
                  y: 0,
                  scale: 1,
                  transition: { 
                    height: { type: "spring", stiffness: 120, damping: 16 }, 
                    opacity: { duration: 0.25 },
                    scale: { type: "spring", stiffness: 120, damping: 16 }
                  }
                }}
                exit={{ 
                  height: 0, 
                  opacity: 0, 
                  y: -15,
                  scale: 0.95,
                  transition: { 
                    height: { duration: 0.2, ease: "easeInOut" }, 
                    opacity: { duration: 0.15 },
                    scale: { duration: 0.15 }
                  }
                }}
                className="overflow-hidden"
              >
                <div className="pt-2 pb-1">
                  <label className="relative flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-slate-700 rounded-2xl cursor-pointer hover:border-cyan-400 hover:bg-slate-800/40 transition-all group overflow-hidden bg-slate-950/40 shadow-inner">
                    {avatarPreview ? (
                      <div className="relative w-full h-full">
                        <img src={avatarPreview} alt="Preview" className="w-full h-full object-cover opacity-70 group-hover:opacity-40 transition-opacity duration-300" />
                        <motion.div 
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 1 }}
                          className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/40 backdrop-blur-[2px]"
                        >
                          <Camera className="text-cyan-400 mb-1.5" size={24} />
                          <span className="text-xs text-white font-semibold tracking-wide bg-slate-900/80 px-2.5 py-1 rounded-md border border-slate-700">Change Photo</span>
                        </motion.div>
                      </div>
                    ) : (
                      <motion.div 
                        initial={{ scale: 0.95 }}
                        animate={{ scale: 1 }}
                        className="flex flex-col items-center justify-center pt-5 pb-6 text-slate-400 group-hover:text-cyan-400 transition-colors duration-300"
                      >
                        <Camera size={32} className="mb-2.5 opacity-60 group-hover:scale-110 transition-transform duration-300" />
                        <p className="text-sm font-semibold">Click to browse</p>
                        <p className="text-xs text-slate-500 mt-1">SVG, PNG, JPG or GIF</p>
                      </motion.div>
                    )}
                    <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                  </label>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Submission Trigger Button */}
          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.025, boxShadow: "0 12px 30px -5px rgba(6, 182, 212, 0.45)" }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isSigningUp}
            className="w-full py-4 bg-gradient-to-r from-cyan-500  to-purple-600 text-white font-bold rounded-xl shadow-lg shadow-cyan-500/20 transition-all duration-200 flex justify-center items-center gap-2.5 mt-4 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <AnimatePresence mode="wait">
              {isSigningUp ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-2"
                >
                  <Loader2 size={20} className="animate-spin text-white" />
                  <span className="tracking-wide">Creating Account...</span>
                </motion.div>
              ) : (
                <motion.span
                  key="idle"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="tracking-wide"
                >
                  Create Account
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
          Already have an account?{" "}
          <Link to="/login" className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors duration-200 relative inline-block group/link">
            Log in here
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-cyan-400 group-hover/link:w-full transition-all duration-300" />
          </Link>
        </motion.div>
        </div>

        {/* THIN WHITE COLUMN SEPARATOR (Hidden on small screens) */}
        <div className="hidden md:block w-[1px] h-full bg-white/20 absolute left-1/2 top-0 shadow-[0_0_12px_rgba(255,255,255,0.3)] z-20"></div>

        {/* RIGHT COLUMN: FULL COVER ANIMATION (Hidden on small screens) */}
        <div className="hidden md:block w-full md:w-1/2 relative overflow-hidden">
          <AnimatedSignupCover />
        </div>

      </motion.div>
    </div>
  );
}