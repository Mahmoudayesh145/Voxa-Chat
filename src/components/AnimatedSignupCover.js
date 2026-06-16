import { motion } from "framer-motion";
import { UserPlus, ShieldCheck, Zap, Globe, Sparkles } from "lucide-react";

export default function AnimatedSignupCover() {
  return (
    <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-950 overflow-hidden flex flex-col items-center justify-center">
      
      {/* Massive Glowing Orbs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-20%] right-[-10%] w-[120%] h-[120%] bg-cyan-500/20 blur-[100px] rounded-full mix-blend-screen pointer-events-none"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-[-30%] left-[-20%] w-[150%] h-[150%] bg-purple-600/20 blur-[120px] rounded-full mix-blend-screen pointer-events-none"
      />

      {/* Floating Network Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]"></div>

      {/* Floating Icons Layer */}
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        
        {/* Center Main Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1.5, type: "spring", bounce: 0.5 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-cyan-400 blur-2xl opacity-40 rounded-full animate-pulse"></div>
          <div className="w-28 h-28 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-full p-1 shadow-[0_0_50px_rgba(6,182,212,0.5)]">
            <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center">
              <UserPlus size={48} className="text-cyan-400" />
            </div>
          </div>
        </motion.div>

        {/* Orbiting Icons */}
        <OrbitingIcon 
          icon={<ShieldCheck size={24} className="text-emerald-400" />} 
          delay={0} radius={120} duration={15} 
        />
        <OrbitingIcon 
          icon={<Zap size={24} className="text-amber-400" />} 
          delay={5} radius={160} duration={12} reverse 
        />
        <OrbitingIcon 
          icon={<Globe size={24} className="text-blue-400" />} 
          delay={2} radius={200} duration={20} 
        />
        <OrbitingIcon 
          icon={<Sparkles size={24} className="text-purple-400" />} 
          delay={8} radius={100} duration={10} reverse 
        />

      </div>

      {/* Modern Typography Overlay */}
      <div className="absolute bottom-12 left-0 w-full text-center z-20 px-8">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-2xl font-bold text-white mb-2"
        >
          Join the Network
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-slate-400 text-sm font-medium"
        >
          Connect with friends, share moments, and chat instantly from anywhere.
        </motion.p>
      </div>

    </div>
  );
}

// Helper component for orbiting icons
function OrbitingIcon({ icon, delay, radius, duration, reverse }) {
  return (
    <motion.div
      animate={{ 
        rotate: reverse ? [360, 0] : [0, 360] 
      }}
      transition={{ 
        duration, 
        repeat: Infinity, 
        ease: "linear" 
      }}
      className="absolute top-1/2 left-1/2 w-0 h-0 flex items-center justify-center"
    >
      <motion.div 
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay, duration: 1 }}
        className="absolute flex items-center justify-center"
        style={{ transform: `translateX(${radius}px)` }}
      >
        <div className="p-3 bg-slate-800/80 backdrop-blur-md border border-slate-600 rounded-2xl shadow-xl">
          {/* Counter-rotate the inner icon so it stays upright */}
          <motion.div
            animate={{ rotate: reverse ? [-360, 0] : [0, -360] }}
            transition={{ duration, repeat: Infinity, ease: "linear" }}
          >
            {icon}
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
