/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { 
  History, 
  Skull, 
  Brain, 
  Users, 
  Film, 
  Globe, 
  ShieldAlert, 
  ChevronDown,
  ArrowRight,
  UserCircle,
  Activity,
  AlertTriangle,
  Flame,
  Scale
} from "lucide-react";
import { useState, useRef, useEffect, ReactNode } from "react";

/// --- Components ---

const SectionHeading = ({ number, title, subtitle }: { number: string; title: string; subtitle?: string }) => (
  <div className="mb-12">
    <div className="flex items-center gap-4 mb-2">
      <span className="font-mono text-brand-red text-[11px] font-bold tracking-tighter uppercase px-2 py-0.5 bg-brand-red/10 border border-brand-red/20">FILE_{number}</span>
      <div className="h-[1px] flex-1 bg-white/5" />
    </div>
    <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-4">
      {title}
    </h2>
    {subtitle && (
      <p className="text-zinc-500 font-serif italic text-xl max-w-2xl">
        {subtitle}
      </p>
    )}
  </div>
);

const GlassCard = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`bg-white/[0.02] border border-white/10 backdrop-blur-md p-8 rounded-sm hover:border-white/20 transition-all duration-500 ${className}`}>
    {children}
  </div>
);

const NavLink = ({ href, label }: { href: string; label: string }) => (
  <a 
    href={href} 
    className="group flex flex-col items-end gap-1 opacity-40 hover:opacity-100 transition-opacity"
  >
    <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-white">
      {label}
    </span>
    <div className="w-0 h-[1px] bg-brand-red group-hover:w-full transition-all duration-300" />
  </a>
);

const EvidenceBoard = () => (
  <div className="relative w-full h-[500px]">
    <motion.div 
      initial={{ rotate: -2, y: 20 }}
      whileInView={{ rotate: 1, y: 0 }}
      className="absolute inset-0 bg-white/[0.03] border border-white/10 backdrop-blur-sm rounded-sm flex flex-col p-6 shadow-2xl skew-y-1"
    >
      <div className="flex justify-between border-b border-white/10 pb-3 mb-6">
        <span className="text-[10px] font-mono opacity-40 uppercase tracking-tighter">EVIDENCE_FILE_749.DB</span>
        <span className="text-[10px] font-mono text-brand-red font-bold uppercase tracking-widest text-glow">TOP SECRET</span>
      </div>
      
      <div className="grid grid-cols-2 gap-4 flex-1">
        <div className="relative group overflow-hidden bg-zinc-900 border border-white/5">
          <img src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" alt="Evidence 1" />
          <span className="absolute bottom-2 left-2 text-[8px] uppercase tracking-widest bg-black/60 px-1">MIAMI '82 // 03:00</span>
        </div>
        <div className="relative group overflow-hidden bg-zinc-900 border border-white/5">
          <img src="https://images.unsplash.com/photo-1584438784894-089d6a62b840?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" alt="Evidence 2" />
          <span className="absolute bottom-2 left-2 text-[8px] uppercase tracking-widest bg-black/60 px-1">CARTEL_LAB_09</span>
        </div>
        <div className="col-span-2 bg-black/40 border border-white/5 p-5 flex items-center justify-center">
          <p className="text-[11px] font-mono leading-relaxed text-zinc-400 italic">
            "The chemical structure mimics neurotransmitters so effectively the brain forgets how to produce joy without it. This is the ultimate economic capture."
          </p>
        </div>
      </div>

      <div className="mt-6 flex gap-1">
        <div className="h-1 bg-brand-red flex-1" />
        <div className="h-1 bg-white/5 flex-1" />
        <div className="h-1 bg-white/5 flex-1" />
      </div>
    </motion.div>
    
    {/* Redacted Tape */}
    <motion.div 
      initial={{ x: 20, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      className="absolute top-8 -right-4 redacted-tape rotate-12 shadow-xl z-20"
    >
      <span className="text-[10px] text-yellow-500 font-bold uppercase tracking-widest">REDACTED_ACCESS</span>
    </motion.div>
  </div>
);

const IntelligenceBar = () => {
  const stats = [
    { label: "History", title: "Andean\nRoots", meta: "01 // 1970-1985" },
    { label: "Biology", title: "Synaptic\nOverload", meta: "02 // Addiction Loop" },
    { label: "Cartels", title: "Ghost\nLogistics", meta: "03 // Supply Chain", glow: true },
    { label: "Society", title: "Urban\nScars", meta: "04 // Impact Analysis" }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="bg-white/5 border border-white/10 p-6 flex flex-col justify-between h-40 hover:bg-white/[0.08] transition-colors relative overflow-hidden group"
        >
          {s.glow && <div className="absolute top-0 right-0 w-24 h-24 bg-brand-red/10 blur-3xl group-hover:bg-brand-red/20 transition-all" />}
          <span className="text-[10px] uppercase text-brand-red font-bold tracking-widest mb-4">{s.label}</span>
          <h3 className="text-xl font-bold leading-tight uppercase whitespace-pre-line group-hover:tracking-tight transition-all">{s.title}</h3>
          <span className="text-[9px] opacity-30 mt-auto font-mono">{s.meta}</span>
        </motion.div>
      ))}
    </div>
  );
};

// --- Main App ---

export default function App() {
  const containerRef = useRef(null);
  
  const [activeStory, setActiveStory] = useState(0);

  const stories = [
    {
      name: "Marcus D.",
      role: "Former Logistics Coordinator",
      quote: "The money was a ghost. You saw it, but it never felt real. Only the fear was real.",
      detail: "Involved in high-level distribution for 6 years before a multi-agency crackdown led to his arrest."
    },
    {
      name: "Sarah L.",
      role: "Recovery Advocate",
      quote: "It doesn't just take your money or your health. It takes your memories.",
      detail: "After lost custody of her children, Sarah successfully completed integrated therapy and has been sober for 9 years."
    },
    {
      name: "Det. Rodriguez",
      role: "Narcotics Task Force",
      quote: "We're fighting an ocean with a bucket. But every drop matters.",
      detail: "20 years on the frontlines of coastal interdiction operations."
    }
  ];

  return (
    <div ref={containerRef} className="relative min-h-screen text-off-white">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-red/10 blur-[150px] rounded-full opacity-50" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[150px] rounded-full opacity-30" />
      </div>

      <div className="noise-overlay" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/10 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-brand-red flex items-center justify-center">
                <span className="font-display font-black text-black italic text-xs">P</span>
              </div>
              <span className="font-display font-black tracking-tighter text-sm uppercase">The White Line</span>
            </div>
            <div className="h-4 w-[1px] bg-white/10 hidden md:block" />
            <div className="hidden md:flex items-center gap-4">
              <span className="bg-brand-red text-[10px] font-black px-2 py-0.5 tracking-tighter uppercase text-white animate-pulse">Live Dossier</span>
              <span className="text-[10px] font-mono tracking-widest opacity-40 uppercase hidden lg:block">Case: Project White-Cloud // 1978-2024</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-10">
            <NavLink href="#history" label="Archive" />
            <NavLink href="#cartels" label="Logistics" />
            <NavLink href="#biological" label="Impact" />
            <NavLink href="#human" label="Data" />
            <button className="px-5 py-2 bg-white text-black font-black uppercase tracking-widest text-[10px] hover:bg-brand-red hover:text-white transition-all transform hover:-translate-y-0.5 active:translate-y-0">
              Access Vault
            </button>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <div className="pt-24">
        
        {/* Cinematic Hero */}
        <section className="min-h-[90vh] flex items-center px-8 max-w-7xl mx-auto relative mb-32">
          <div className="grid grid-cols-12 gap-12 items-center w-full">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="col-span-12 lg:col-span-7"
            >
              <span className="text-[11px] font-mono tracking-[0.5em] text-brand-red uppercase font-bold mb-8 block text-glow">
                INTELLIGENCE_DOSSIER_01
              </span>
              <h1 className="hero-title mb-8">
                THE PRICE<br/>OF A <span className="text-brand-red">LINE</span>
              </h1>
              <p className="text-xl md:text-2xl font-serif italic text-zinc-400 max-w-xl leading-relaxed mb-12">
                An immersive exploration of neurochemical hijacking, cartel architecture, and the social fragmentation of the global trade.
              </p>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
                <button className="px-10 py-5 bg-white text-black font-black uppercase tracking-[0.2em] text-xs hover:bg-brand-red hover:text-white transition-all">
                  ENTER ARCHIVE
                </button>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-600 font-bold mb-1">Investigation Trailer</span>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-[1px] bg-brand-red" />
                    <span className="text-xs font-mono tracking-tighter opacity-70 italic">02:44 // 4K CINEMATIC</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="col-span-12 lg:col-span-5 hidden lg:block"
            >
              <EvidenceBoard />
            </motion.div>
          </div>
        </section>

        {/* Intelligence Bar */}
        <section className="px-8 max-w-7xl mx-auto mb-48">
          <IntelligenceBar />
        </section>

        {/* Investigative Sections */}
        <main className="px-8 max-w-7xl mx-auto space-y-64 pb-32">
          
          {/* Origins */}
          <section id="history" className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
            <div className="lg:col-span-5 order-2 lg:order-1">
               <div className="relative group">
                 <div className="aspect-[4/5] bg-zinc-900 border border-white/5 overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1584438784894-089d6a62b840?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-1000" alt="Laboratory" />
                 </div>
                 <div className="absolute -bottom-10 -right-10 w-2/3 glass p-8 shadow-3xl">
                    <span className="text-[10px] font-mono text-brand-red font-bold uppercase mb-4 block">CHEMISTRY_ARCHIVE</span>
                    <p className="text-sm font-serif italic leading-relaxed text-zinc-300">
                      "A drug that allows a man to work without food, and sleep without exhaustion." – Albert Niemann, 1860.
                    </p>
                 </div>
               </div>
            </div>
            
            <div className="lg:col-span-7 order-1 lg:order-2">
              <SectionHeading 
                number="01" 
                title="Synthetic Metamorphosis" 
                subtitle="Tracing the chemical pivot from sacred ritual to industrial alkaloid." 
              />
              <div className="space-y-8 text-zinc-400 text-lg leading-relaxed max-w-xl">
                <p>
                  Rooted in ancient Andean culture, the coca leaf was a symbol of resilience. The 19th-century isolation of cocaine changed the human trajectory forever—infusing it into medicine, tonics, and even the "magical" theories of early psychoanalysis.
                </p>
                <GlassCard className="border-l-2 border-l-brand-red">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-white mb-2">The Pivot: 1914</h4>
                  <p className="text-xs text-zinc-500 font-mono tracking-tight">The Harrison Act drove the market into the shadows, birthing the violent logistics of the modern cartels.</p>
                </GlassCard>
              </div>
            </div>
          </section>

          {/* Biological */}
          <section id="biological">
            <div className="text-center max-w-4xl mx-auto mb-20">
              <SectionHeading number="02" title="The Cognitive Capture" />
              <p className="text-zinc-500 text-xl font-serif italic">The moment the neurochemistry of survival is hacked by the neurochemistry of pleasure.</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white/[0.02] border border-white/5 p-10 flex flex-col gap-6 group hover:bg-white/[0.04] transition-colors relative">
                <Brain className="w-12 h-12 text-brand-red opacity-50 group-hover:opacity-100 transition-opacity" />
                <h3 className="text-3xl font-black uppercase tracking-tighter">Synaptic Flooding</h3>
                <p className="text-zinc-500 leading-relaxed">By preventing dopamine reabsorption, the drug traps the brain in a feedback loop of artificial reward, permanently altering decision-making centers.</p>
                <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between font-mono text-[10px] text-zinc-600">
                  <span>DOPAMINE_SATURATION</span>
                  <span className="text-brand-red">CRITICAL_LEVEL</span>
                </div>
              </div>
              <div className="bg-white/[0.02] border border-white/5 p-10 flex flex-col gap-6 group hover:bg-white/[0.04] transition-colors relative">
                <Activity className="w-12 h-12 text-brand-red opacity-50 group-hover:opacity-100 transition-opacity" />
                <h3 className="text-3xl font-black uppercase tracking-tighter">Biological Debt</h3>
                <p className="text-zinc-500 leading-relaxed">The cardiovascular system pays the price. Arterial scarring and chronic hypertension create a ticking clock in the user's primary physiology.</p>
                <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between font-mono text-[10px] text-zinc-600">
                  <span>PHYSIO_DEGRADATION</span>
                  <span className="text-brand-red">PERMANENT_SCAR</span>
                </div>
              </div>
            </div>
          </section>

          {/* Social Scars */}
          <section id="human" className="space-y-16">
            <div className="flex flex-col lg:flex-row justify-between items-end gap-12">
               <div className="max-w-2xl">
                <SectionHeading number="03" title="Fragments of Reality" />
                <p className="text-zinc-500 text-lg">Beyond the metadata lie the survivors—the structural collateral damage of a $540 billion industry.</p>
               </div>
               <div className="flex gap-4 mb-4">
                  {stories.map((_, i) => (
                    <button 
                      key={i}
                      onClick={() => setActiveStory(i)}
                      className={`w-16 h-1 transition-all duration-700 ${activeStory === i ? 'bg-brand-red w-32' : 'bg-white/5'}`} 
                    />
                  ))}
               </div>
            </div>

            <div className="min-h-[400px] bg-white/[0.01] border border-white/5 p-12 relative">
               <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStory}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
                  >
                    <div className="lg:col-span-7 space-y-8">
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-zinc-900 border border-white/10 rounded-full flex items-center justify-center">
                             <Users className="w-5 h-5 text-zinc-600" />
                          </div>
                          <div>
                            <h4 className="text-2xl font-black uppercase tracking-tighter">{stories[activeStory].name}</h4>
                            <span className="text-[10px] font-mono uppercase text-brand-red tracking-widest">{stories[activeStory].role}</span>
                          </div>
                       </div>
                       <blockquote className="text-5xl md:text-6xl font-serif italic text-white leading-tight">
                         "{stories[activeStory].quote}"
                       </blockquote>
                       <p className="text-zinc-500 max-w-lg leading-relaxed italic">{stories[activeStory].detail}</p>
                    </div>
                    <div className="lg:col-span-5 h-80 bg-zinc-900/50 flex items-center justify-center border border-white/5 overflow-hidden">
                       <div className="text-[200px] font-black transform -rotate-12 opacity-5 select-none font-display">FILE</div>
                       <div className="absolute inset-0 flex items-center justify-center">
                          <Film className="w-16 h-16 text-zinc-800" />
                       </div>
                    </div>
                  </motion.div>
               </AnimatePresence>
            </div>
          </section>

          {/* Final Call */}
          <section className="relative py-40 border border-brand-red/20 bg-zinc-950 overflow-hidden text-center rounded-sm">
             <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="grid grid-cols-24 h-full">
                  {Array.from({length: 48}).map((_, i) => (
                    <div key={i} className="border-r border-white/5" />
                  ))}
                </div>
             </div>
             
             <div className="relative z-10 max-w-4xl mx-auto px-10">
                <Skull className="w-16 h-16 text-brand-red mx-auto mb-10 text-glow" />
                <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-8 leading-[0.9]">Reality is NOT<br/><span className="text-brand-red">CINEMA.</span></h2>
                <p className="text-zinc-500 text-xl font-serif italic mb-16 leading-relaxed max-w-2xl mx-auto">
                  Behind the neon lights and the anti-hero tropes is a trail of biological decay and systemic devastation. The investigation continues.
                </p>
                <div className="flex flex-col md:flex-row gap-6 justify-center">
                  <button className="px-12 py-5 bg-brand-red text-white font-black uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-black transition-all">
                    Find Integrated Support
                  </button>
                  <button className="px-12 py-5 bg-white/5 border border-white/10 text-white font-black uppercase tracking-[0.2em] text-xs hover:border-white/40 transition-all">
                    Educational Archive
                  </button>
                </div>
             </div>
          </section>
        </main>
      </div>

      {/* Footer Ticker */}
      <footer className="fixed bottom-0 left-0 w-full z-50 h-10 bg-brand-red flex items-center overflow-hidden border-t border-black/20">
         <div className="ticker-scroll text-black font-black">
            {[1, 2].map((_, idx) => (
              <div key={idx} className="flex gap-12 items-center">
                <span>Global Trade Value: $540 Billion Yearly</span>
                <span className="opacity-40">//</span>
                <span>Production up 35% in Colombia</span>
                <span className="opacity-40">//</span>
                <span>Health Crisis: 2.1m Registered Addicts</span>
                <span className="opacity-40">//</span>
                <span>Synaptic Hijacking: Permanent Damage Risk High</span>
                <span className="opacity-40">//</span>
                <span>Structural Instability in Traversed Regions </span>
                <span className="opacity-40">//</span>
              </div>
            ))}
         </div>
      </footer>
    </div>
  );
}
