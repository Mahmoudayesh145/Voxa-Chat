import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MessageCircle, Zap, Shield, Image as ImageIcon, Users } from "lucide-react";

export default function WelcomePage() {

  const features = [
    {
      icon: <Zap className="text-amber-400 w-6 h-6" />,
      title: "Lightning Fast",
      description: "Real-time messaging with zero latency. Feel the speed in every conversation.",
      bg: "bg-amber-400/10",
      border: "border-amber-400/20"
    },
    {
      icon: <Shield className="text-emerald-400 w-6 h-6" />,
      title: "Secure & Private",
      description: "Your conversations are protected with industry-standard encryption.",
      bg: "bg-emerald-400/10",
      border: "border-emerald-400/20"
    },
    {
      icon: <ImageIcon className="text-fuchsia-400 w-6 h-6" />,
      title: "Rich Media",
      description: "Share images, files, and moments seamlessly with your friends and family.",
      bg: "bg-fuchsia-400/10",
      border: "border-fuchsia-400/20"
    },
    {
      icon: <Users className="text-blue-400 w-6 h-6" />,
      title: "Group Chats",
      description: "Create communities, collaborate with teams, and stay connected together.",
      bg: "bg-blue-400/10",
      border: "border-blue-400/20"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-screen z-10 px-4 py-12 relative overflow-hidden">
      {/* Huge Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] pointer-events-none animate-pulse" style={{ animationDelay: "1s" }} />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-5xl w-full flex flex-col items-center text-center"
      >
        {/* Logo and Welcome Title */}
        <motion.div variants={itemVariants} className="mb-6 relative">
          <motion.div 
            animate={{ rotate: [0, 10, -10, 0] }} 
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-24 h-24 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-3xl mx-auto flex items-center justify-center shadow-[0_0_40px_rgba(6,182,212,0.4)] mb-8 relative z-10"
          >
            <MessageCircle className="text-white w-12 h-12" />
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-purple-400 tracking-tight drop-shadow-sm mb-4">
            Welcome to Voxa-Chat
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Experience the next generation of communication. Connect instantly, share seamlessly, and communicate securely with the people who matter most.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <motion.div 
          variants={itemVariants} 
          className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl mt-12 mb-16"
        >
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.03, translateY: -5 }}
              className={`p-6 rounded-3xl bg-slate-800/40 backdrop-blur-md border ${feature.border} shadow-xl flex items-start gap-4 transition-all duration-300`}
            >
              <div className={`p-3 rounded-2xl ${feature.bg} shadow-inner shrink-0`}>
                {feature.icon}
              </div>
              <div className="text-left">
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Action Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-6 w-full max-w-md">
          <Link to="/signup" className="w-full">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(168,85,247,0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-lg rounded-2xl shadow-[0_10px_20px_rgba(168,85,247,0.2)] transition-all"
            >
              Create Account
            </motion.button>
          </Link>
          
          <Link to="/login" className="w-full">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-4 bg-slate-800/80 hover:bg-slate-700/80 backdrop-blur-lg border border-slate-600 text-white font-bold text-lg rounded-2xl shadow-lg transition-all"
            >
              Login Instead
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
