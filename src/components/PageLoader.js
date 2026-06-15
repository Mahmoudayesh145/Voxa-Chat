import { motion } from "framer-motion";

import ChatBackground from "./ChatBackground";

const PageLoader = () => {

    
    return (
        <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-slate-900"
        exit={{
            transition: { staggerChildren: 0.1, staggerDirection: -1 }
        }}
        >
        {/* App Background matching ChatPage */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-800 to-slate-950" />
        <ChatBackground />
        <div className="absolute top-0 left-4 size-96 bg-cyan-800 opacity-20 blur-[100px]" />
        <div className="absolute bottom-0 right-4 size-96  opacity-20 blur-[100px]" />

        {/* Main Animated Content */}
        <div className="relative flex flex-col items-center gap-8 z-10">
            
            {/* Dynamic Catchy Geometric Loader */}
            <div className="relative w-24 h-24 flex items-center justify-center">
            <motion.div
                animate={{ rotate: 360, borderRadius: ["25% 75% 70% 30%", "50% 50% 50% 50%", "25% 75% 70% 30%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-4 border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.4)]"
            />
            <motion.div
                animate={{ rotate: -360, borderRadius: ["75% 25% 30% 70%", "50% 50% 50% 50%", "75% 25% 30% 70%"] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute w-16 h-16 border-4 border-dashed border-fuchsia-500"
            />
            <div className="w-4 h-4 bg-white rounded-full animate-ping shadow-[0_0_10px_#fff]" />
            </div>


            {/* Audio-Wave Style Progress Indicator */}
            <div className="flex items-center gap-1 h-6">
            {[...Array(9)].map((_, i) => (
                <motion.div
                key={i}
                className="w-1 bg-gradient-to-t from-cyan-500 to-fuchsia-500 rounded-full"
                animate={{ height: [4, 24, 4] }}
                transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    delay: i * 0.07,
                    ease: "easeInOut"
                }}
                />
            ))}
            </div>
        </div>
        </motion.div>
    );
};

export default PageLoader;