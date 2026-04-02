import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Gamepad2, Music } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-500/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <header className="relative z-10 pt-8 pb-4 px-6 flex flex-col items-center">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center gap-3 mb-2"
        >
          <Gamepad2 className="text-cyan-400 w-8 h-8 drop-shadow-[0_0_8px_#22d3ee]" />
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter italic uppercase">
            Neon <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">Snake</span>
          </h1>
        </motion.div>
        <p className="text-slate-500 font-mono text-xs uppercase tracking-[0.3em]">Retro Arcade Experience</p>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Sidebar - Info/Stats */}
        <div className="lg:col-span-3 order-2 lg:order-1 space-y-8">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-2xl bg-slate-900/40 border border-white/5 backdrop-blur-md"
          >
            <h2 className="text-cyan-400 font-bold mb-4 flex items-center gap-2">
              <Gamepad2 size={18} /> CONTROLS
            </h2>
            <ul className="space-y-3 text-sm text-slate-400 font-mono">
              <li className="flex justify-between"><span>MOVE</span> <span className="text-white">ARROWS / WASD</span></li>
              <li className="flex justify-between"><span>PAUSE</span> <span className="text-white">SPACE</span></li>
              <li className="flex justify-between"><span>RESET</span> <span className="text-white">GAME OVER BTN</span></li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="p-6 rounded-2xl bg-slate-900/40 border border-white/5 backdrop-blur-md"
          >
            <h2 className="text-pink-500 font-bold mb-4 flex items-center gap-2">
              <Music size={18} /> NOW PLAYING
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Enjoy AI-generated synthwave beats while you dominate the grid. Keep the rhythm to stay in the zone.
            </p>
          </motion.div>
        </div>

        {/* Center - Game Window */}
        <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 20 }}
          >
            <SnakeGame />
          </motion.div>
        </div>

        {/* Right Sidebar - Music Player */}
        <div className="lg:col-span-3 order-3 space-y-8">
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <MusicPlayer />
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="p-6 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-pink-500/10 border border-white/5"
          >
            <h3 className="text-white font-bold mb-2">PRO TIP</h3>
            <p className="text-sm text-slate-400">
              The faster you move, the higher the adrenaline. Don't let the neon lights distract you from the food!
            </p>
          </motion.div>
        </div>
      </main>

      <footer className="relative z-10 py-12 text-center text-slate-600 text-xs uppercase tracking-widest">
        &copy; 2026 NEON ARCADE &bull; POWERED BY GOOGLE AI STUDIO
      </footer>
    </div>
  );
}
