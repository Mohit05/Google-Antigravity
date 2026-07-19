import { motion } from "motion/react";
import { ArrowUpRight, Cpu, Layers, Network, Quote, Sparkles, BookOpen } from "lucide-react";

interface LandingPageProps {
  onStartEnrollment: () => void;
  onEnterDashboard: () => void;
  isEnrolled: boolean;
  studentName?: string;
}

export default function LandingPage({
  onStartEnrollment,
  onEnterDashboard,
  isEnrolled,
  studentName,
}: LandingPageProps) {
  return (
    <div className="min-h-screen flex flex-col font-sans select-none">
      {/* Navigation */}
      <nav className="w-full sticky top-0 z-50 bg-cubist-bg border-b-4 border-cubist-charcoal flex justify-between items-center px-6 md:px-10 py-5">
        <div className="font-display text-4xl md:text-5xl font-black uppercase tracking-tighter text-cubist-charcoal">
          CUBIST AI
        </div>
        
        <div className="hidden lg:flex gap-6 items-center">
          <a
            href="#theory"
            className="text-cubist-terracotta font-bold border-b-2 border-cubist-terracotta-container hover:translate-x-0.5 hover:-translate-y-0.5 transition-transform font-mono text-xs uppercase"
          >
            Theory
          </a>
          <a
            href="#synthesis"
            className="text-cubist-charcoal hover:text-cubist-terracotta font-medium hover:translate-x-0.5 hover:-translate-y-0.5 transition-transform font-mono text-xs uppercase"
          >
            Synthesis
          </a>
          <a
            href="#gallery"
            className="text-cubist-charcoal hover:text-cubist-terracotta font-medium hover:translate-x-0.5 hover:-translate-y-0.5 transition-transform font-mono text-xs uppercase"
          >
            Gallery
          </a>
          <a
            href="#lineage"
            className="text-cubist-charcoal hover:text-cubist-terracotta font-medium hover:translate-x-0.5 hover:-translate-y-0.5 transition-transform font-mono text-xs uppercase"
          >
            Lineage
          </a>
        </div>

        <div className="flex gap-3">
          {isEnrolled ? (
            <button
              onClick={onEnterDashboard}
              id="nav-dashboard-btn"
              className="bg-cubist-blue-container text-white font-mono text-xs px-6 py-2.5 cubist-border hover-ghost transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              <Cpu className="w-4 h-4" />
              STUDENT PORTAL
            </button>
          ) : (
            <button
              onClick={onStartEnrollment}
              id="nav-enroll-btn"
              className="bg-cubist-terracotta-container text-white font-mono text-xs px-6 py-2.5 cubist-border hover-ghost transition-all active:scale-95 cursor-pointer"
            >
              ENROLL
            </button>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 md:px-10 py-16 flex flex-col lg:flex-row gap-10 items-center overflow-hidden">
        <div className="z-10 flex-1 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h1 className="font-display text-5xl md:text-7xl font-black uppercase max-w-2xl leading-none">
              <span className="inline-block bg-cubist-yellow px-4 py-2 w-fit -rotate-1 mb-2 text-cubist-charcoal">
                Master the
              </span>
              <br />
              <span className="inline-block bg-cubist-charcoal text-cubist-bg px-4 py-2 w-fit rotate-1 mb-2">
                Future of
              </span>
              <br />
              <span className="inline-block bg-cubist-terracotta text-white px-4 py-2 w-fit -rotate-1">
                Intelligence
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-serif text-lg md:text-xl max-w-md bg-cubist-bg/95 p-6 cubist-border leading-relaxed"
          >
            A fragmented perspective on artificial synthesis. Deconstruct logic.
            Rebuild agency. Join the elite practitioners of analytical AI.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            {isEnrolled ? (
              <button
                onClick={onEnterDashboard}
                id="hero-portal-btn"
                className="bg-cubist-charcoal text-white px-8 py-5 cubist-border hover-ghost transition-all font-mono text-sm uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer"
              >
                ACCESS WORKSPACE <ArrowUpRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={onStartEnrollment}
                id="hero-journey-btn"
                className="bg-cubist-yellow-dark text-white px-8 py-5 cubist-border hover-ghost transition-all font-mono text-sm uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer"
              >
                BEGIN JOURNEY <ArrowUpRight className="w-5 h-5" />
              </button>
            )}
            
            <a
              href="#phases"
              className="border-3 border-cubist-charcoal text-cubist-charcoal font-bold px-8 py-5 font-mono text-sm uppercase tracking-widest flex items-center justify-center hover:bg-cubist-low transition-colors"
            >
              EXPLORE CURRICULUM
            </a>
          </motion.div>
        </div>

        {/* Cubist Illustration Fragment */}
        <div className="relative flex-1 w-full max-w-xl aspect-[4/3] lg:aspect-[1/1] h-[350px] md:h-[500px]">
          <div className="absolute top-0 right-0 w-11/12 h-[85%] cubist-border z-10 overflow-hidden transform rotate-2">
            <img
              className="w-full h-full object-cover grayscale contrast-125 hover:scale-105 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaHNj4VED8hxepRFjp853rAYa4s9VX119omed4eJp6_2bDp7MIIJHftY1JTHHpimxrK5z7SzVnw3L-kenRLQe5_PFB0BrKdqEIvQSfj5ybTbXr4vbuFS6npXVow1N3xsVMM18vosP55OC4ogCOlo24QYq9VLZ7UxkNUhWdliixU7YHx3k2w3S2x4B3v888Gneor7hFOgumS4f205huTGCLI0tl2OojayiSGao9bu3feRage_XP0XpH"
              alt="Cubist AI Neural Portrait"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute bottom-4 left-4 w-2/3 h-1/2 bg-cubist-terracotta/20 backdrop-blur-md cubist-border -rotate-3 z-20 pointer-events-none"></div>
          
          <div className="absolute top-20 left-6 w-24 h-24 bg-cubist-yellow cubist-border rotate-12 z-30 flex flex-col items-center justify-center hover:rotate-6 transition-all duration-300 shadow-md">
            <Sparkles className="w-10 h-10 text-cubist-charcoal animate-pulse" />
            <span className="font-mono text-[9px] mt-1 font-bold text-cubist-charcoal">SYNTHESIS</span>
          </div>
        </div>
      </section>

      {/* Curriculum Phase Section */}
      <section id="phases" className="px-6 md:px-10 py-24 bg-cubist-low relative border-t-4 border-b-4 border-cubist-charcoal">
        <div className="mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-black uppercase border-l-8 border-cubist-terracotta pl-6 text-cubist-charcoal">
            The Three Phases
          </h2>
          <div className="broken-line"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-6 relative">
          {/* Phase 1: Foundational */}
          <div className="relative z-20 group">
            <div className="bg-cubist-yellow p-1 cubist-border hover:-translate-y-2 transition-transform duration-300">
              <div className="bg-cubist-bg p-8 min-h-[360px] flex flex-col">
                <span className="font-mono text-xs uppercase font-bold text-cubist-yellow-dark mb-4 tracking-widest">
                  Phase 01
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-black text-cubist-charcoal mb-4">
                  Foundational Theory
                </h3>
                <p className="font-serif text-base text-cubist-sand-light/100 leading-relaxed flex-grow text-gray-700">
                  Deconstruct the transformer architecture. Learn the geometry of latent space and the mathematical planes of self-attention.
                </p>
                <div className="mt-8 flex items-center justify-between border-t border-cubist-charcoal/15 pt-4">
                  <span className="font-mono text-xs text-cubist-charcoal/65">Attention Matrix</span>
                  <BookOpen className="w-6 h-6 text-cubist-yellow-dark" />
                </div>
              </div>
            </div>
          </div>

          {/* Phase 2: RAG & Context */}
          <div className="relative z-10 lg:-translate-y-4">
            <div className="bg-cubist-blue-container p-1 cubist-border hover:-translate-y-2 transition-transform duration-300">
              <div className="bg-cubist-bg p-8 min-h-[360px] flex flex-col">
                <span className="font-mono text-xs uppercase font-bold text-cubist-blue mb-4 tracking-widest">
                  Phase 02
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-black text-cubist-charcoal mb-4">
                  Synthesis &amp; Retrieval
                </h3>
                <p className="font-serif text-base leading-relaxed flex-grow text-gray-700">
                  Architect complex RAG pipelines. Integrate dynamic context windows and vector store fragmentation for high-fidelity reasoning.
                </p>
                <div className="mt-8 flex items-center justify-between border-t border-cubist-charcoal/15 pt-4">
                  <span className="font-mono text-xs text-cubist-charcoal/65">Vector Embedding Space</span>
                  <Layers className="w-6 h-6 text-cubist-blue" />
                </div>
              </div>
            </div>
          </div>

          {/* Phase 3: Agentic */}
          <div className="relative z-20 lg:translate-y-4">
            <div className="bg-cubist-terracotta-container p-1 cubist-border hover:-translate-y-2 transition-transform duration-300">
              <div className="bg-cubist-bg p-8 min-h-[360px] flex flex-col">
                <span className="font-mono text-xs uppercase font-bold text-cubist-terracotta mb-4 tracking-widest">
                  Phase 03
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-black text-cubist-charcoal mb-4">
                  Agentic Agency
                </h3>
                <p className="font-serif text-base leading-relaxed flex-grow text-gray-700">
                  Build autonomous multi-agent systems. Fragments of intelligence collaborating to solve problems from multiple cognitive perspectives.
                </p>
                <div className="mt-8 flex items-center justify-between border-t border-cubist-charcoal/15 pt-4">
                  <span className="font-mono text-xs text-cubist-charcoal/65">Cooperative Cognition</span>
                  <Network className="w-6 h-6 text-cubist-terracotta" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section id="gallery" className="px-6 md:px-10 py-24 flex flex-col lg:flex-row items-center gap-16">
        <div className="relative w-full lg:w-1/2">
          <div className="absolute inset-0 bg-cubist-yellow -rotate-2 z-0 w-full h-full scale-105 cubist-border"></div>
          <div className="relative bg-cubist-bg p-10 md:p-12 cubist-border z-10 rotate-1">
            <Quote className="text-cubist-terracotta w-12 h-12 mb-6" />
            <blockquote className="font-serif text-xl md:text-2xl italic text-cubist-charcoal leading-relaxed mb-8">
              "The Cubist AI masterclass deconstructs the black box of intelligence. It doesn't just teach you to code; it teaches you to see the fragmented beauty of data synthesis."
            </blockquote>
            
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 cubist-border overflow-hidden rotate-12">
                <img
                  className="w-full h-full object-cover grayscale contrast-125"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuChsgxfTdmiHzC2951Qapsh2w_G5k85_8SKLu803wdeXXIy3phicQTf8dAMBeR6ciL5OApFJT-hqNpPGINyuDhfiLompvGuC-6xoemEd8zdNIV3OWe95AVeTcVpN7jox1zu96s_8bPi5itzmMxCPFkcEVIh06KIcZdJy6i1-UmtJ21HnL9hWjIfWVJJERL4T4G9l2qrZs138Iyn5S25RB7s6qv79wfnyOxXbmOOhOGyhqtAo-cvUuM2"
                  alt="Marcus Chen portrait"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="font-mono text-xs font-bold text-cubist-charcoal">MARCUS CHEN</p>
                <p className="font-mono text-[10px] text-cubist-sand">CHIEF ARCHITECT, NEXUS SYNERGY</p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 space-y-8">
          <h2 className="font-display text-4xl md:text-5xl font-black uppercase leading-tight text-cubist-charcoal">
            Voices of the <br />
            <span className="text-cubist-terracotta italic">Avant-Garde</span>
          </h2>
          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="w-2.5 h-2.5 bg-cubist-terracotta mt-2.5 shrink-0" />
              <p className="font-serif text-base text-cubist-charcoal leading-relaxed">
                "A paradigm shift in how we approach agentic workflows. Essential for those tired of surface-level tutorials." <span className="font-mono text-xs text-cubist-sand font-bold ml-1">— Sarah L., AI Researcher</span>
              </p>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-2.5 h-2.5 bg-cubist-yellow-dark mt-2.5 shrink-0" />
              <p className="font-serif text-base text-cubist-charcoal leading-relaxed">
                "The methodology here is as rigorous as it is creative. I've never seen technical training this inspiring." <span className="font-mono text-xs text-cubist-sand font-bold ml-1">— David K., Lead Engineer</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="lineage" className="px-6 md:px-10 py-24 text-center relative bg-cubist-charcoal text-cubist-bg overflow-hidden border-b-4 border-cubist-charcoal">
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="font-display text-5xl md:text-8xl font-black uppercase mb-12 leading-none tracking-tighter">
            JOIN THE <br />
            <span className="text-cubist-yellow">ELITE</span>
          </h2>
          <p className="font-serif text-lg md:text-xl text-cubist-low opacity-85 max-w-xl mx-auto mb-14 leading-relaxed">
            Limited fragments remaining. Secure your seat in the next cohort of synthesis practitioners and deconstruct the future with us.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            {isEnrolled ? (
              <button
                onClick={onEnterDashboard}
                id="cta-workspace-btn"
                className="bg-cubist-terracotta text-white px-10 py-5 cubist-border text-xs font-mono font-bold uppercase tracking-widest hover:bg-cubist-terracotta-container transition-all hover:scale-105 cursor-pointer"
              >
                ENTER STUDENT PORTAL
              </button>
            ) : (
              <button
                onClick={onStartEnrollment}
                id="cta-enroll-btn"
                className="bg-cubist-terracotta text-white px-10 py-5 cubist-border text-xs font-mono font-bold uppercase tracking-widest hover:bg-cubist-terracotta-container transition-all hover:scale-105 cursor-pointer"
              >
                ENROLL NOW
              </button>
            )}
            
            <a
              href="#phases"
              className="border-2 border-cubist-bg text-cubist-bg px-10 py-5 text-xs font-mono font-bold uppercase tracking-widest hover:bg-cubist-bg/10 transition-all"
            >
              VIEW CURRICULUM
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-cubist-charcoal text-cubist-bg border-t-4 border-cubist-charcoal px-6 md:px-10 py-16 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="flex flex-col gap-5">
          <div className="font-display text-4xl font-black text-cubist-yellow leading-none tracking-tight">
            CUBIST AI
          </div>
          <p className="text-cubist-low opacity-80 font-serif text-sm max-w-xs leading-relaxed">
            Deconstructing intelligence to reveal its architectural core. A masterclass for the next era of analytical artists and neural architects.
          </p>
        </div>
        
        <div className="flex flex-col gap-4">
          <h4 className="text-white font-mono text-xs font-bold uppercase tracking-widest">Fragments</h4>
          <nav className="flex flex-col gap-3 font-mono text-xs">
            <a href="#theory" className="text-cubist-low opacity-75 hover:opacity-100 hover:text-cubist-yellow transition-colors">Archives</a>
            <a href="#phases" className="text-cubist-low opacity-75 hover:opacity-100 hover:text-cubist-yellow transition-colors">Ethics</a>
            <a href="#gallery" className="text-cubist-low opacity-75 hover:opacity-100 hover:text-cubist-yellow transition-colors">Manifesto</a>
            <a href="#lineage" className="text-cubist-low opacity-75 hover:opacity-100 hover:text-cubist-yellow transition-colors">Contact</a>
          </nav>
        </div>

        <div className="flex flex-col gap-5">
          <h4 className="text-white font-mono text-xs font-bold uppercase tracking-widest">Status</h4>
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 bg-cubist-yellow rounded-full animate-pulse"></div>
            <span className="font-mono text-xs text-white uppercase tracking-wider font-bold">COHORT 12: OPEN</span>
          </div>
          <div className="text-[10px] font-mono text-cubist-sand opacity-80">
            © 1912-2026 CUBIST SYNTHESIS AI. ALL FRAGMENTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
}
