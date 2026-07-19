import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, User, Briefcase, Award, ShieldCheck, Zap, Sparkles, Brain } from "lucide-react";
import { EnrollmentState } from "../types";

interface EnrollmentFlowProps {
  onBack: () => void;
  onEnrollSuccess: (enrollment: EnrollmentState) => void;
}

export default function EnrollmentFlow({ onBack, onEnrollSuccess }: React.PropsWithChildren<EnrollmentFlowProps>) {
  const [name, setName] = useState("");
  const [background, setBackground] = useState("Neural Architect");
  const [primaryAgent, setPrimaryAgent] = useState("Critic");
  const [cohesion, setCohesion] = useState(70);
  const [synthesis, setSynthesis] = useState(80);
  const [philosophicalIntent, setPhilosophicalIntent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [admissionResult, setAdmissionResult] = useState<EnrollmentState | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSubmitting(true);

    // Simulate "Analytical Coordinate Assessment"
    setTimeout(() => {
      const score = Math.floor(Math.random() * 15) + 85; // 85 to 99 score
      const result: EnrollmentState = {
        isEnrolled: true,
        name: name.trim(),
        background,
        primaryAgent,
        admissionScore: score,
        admittedAt: new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
      };
      setAdmissionResult(result);
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen py-12 px-4 md:px-10 flex flex-col items-center justify-center font-sans max-w-4xl mx-auto select-none">
      <div className="w-full mb-8 flex justify-between items-center">
        <button
          onClick={onBack}
          className="flex items-center gap-2 font-mono text-xs uppercase font-bold text-cubist-charcoal hover:text-cubist-terracotta transition-colors border-b-2 border-cubist-charcoal"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Canvas
        </button>
        <span className="font-mono text-xs uppercase font-bold bg-cubist-yellow text-cubist-charcoal px-3 py-1 border-2 border-cubist-charcoal">
          Admissions: COHORT 12
        </span>
      </div>

      {!admissionResult ? (
        <div className="w-full bg-cubist-bg cubist-border plane-shadow p-6 md:p-10">
          <div className="border-b-4 border-cubist-charcoal pb-6 mb-8 text-left">
            <h1 className="font-display text-4xl md:text-5xl font-black uppercase text-cubist-charcoal leading-none">
              Analytical Mind Assessment
            </h1>
            <p className="font-serif text-sm text-cubist-sand mt-2 italic">
              Our masterclass accepts only a selected cluster of practitioners. Deconstruct your profile below to secure coordinates.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 text-left">
            {/* Row 1: Name & Background */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block font-mono text-xs uppercase font-bold text-cubist-charcoal">
                  Practitioner Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 w-4 h-4 text-cubist-sand" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Marcus Chen"
                    className="w-full pl-10 pr-4 py-3 bg-cubist-low border-3 border-cubist-charcoal font-sans text-base focus:outline-none focus:ring-2 focus:ring-cubist-yellow-dark"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block font-mono text-xs uppercase font-bold text-cubist-charcoal">
                  Cognitive Domain
                </label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-3.5 w-4 h-4 text-cubist-sand" />
                  <select
                    value={background}
                    onChange={(e) => setBackground(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-cubist-low border-3 border-cubist-charcoal font-mono text-xs uppercase font-bold focus:outline-none focus:ring-2 focus:ring-cubist-yellow-dark"
                  >
                    <option value="Neural Architect">Neural Architect</option>
                    <option value="Computational Artist">Computational Artist</option>
                    <option value="Brutalist Philosopher">Brutalist Philosopher</option>
                    <option value="Mathematical Theorist">Mathematical Theorist</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Row 2: Mind Overlap & Sliders */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-cubist-charcoal/10">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="block font-mono text-xs uppercase font-bold text-cubist-charcoal">
                    Logical Cohesion Vector
                  </label>
                  <span className="font-mono text-xs font-bold bg-cubist-charcoal text-white px-2 py-0.5">{cohesion}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={cohesion}
                  onChange={(e) => setCohesion(Number(e.target.value))}
                  className="w-full accent-cubist-charcoal h-2 bg-cubist-low rounded-lg appearance-none cursor-pointer"
                />
                <span className="block font-mono text-[10px] text-cubist-sand uppercase">
                  Propensity to construct formal, rule-bounded logic.
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="block font-mono text-xs uppercase font-bold text-cubist-charcoal">
                    Creative Synthesis Matrix
                  </label>
                  <span className="font-mono text-xs font-bold bg-cubist-charcoal text-white px-2 py-0.5">{synthesis}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={synthesis}
                  onChange={(e) => setSynthesis(Number(e.target.value))}
                  className="w-full accent-cubist-charcoal h-2 bg-cubist-low rounded-lg appearance-none cursor-pointer"
                />
                <span className="block font-mono text-[10px] text-cubist-sand uppercase">
                  Ability to find connections in fragmented, non-linear conceptual planes.
                </span>
              </div>
            </div>

            {/* Row 3: Affinity Agent & Philosophy */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-cubist-charcoal/10">
              <div className="space-y-2">
                <label className="block font-mono text-xs uppercase font-bold text-cubist-charcoal">
                  Affinity Agent Cohort
                </label>
                <p className="font-serif text-xs text-cubist-sand mb-2">
                  Select the cognitive agent that best matches your critique style.
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {["Scribe", "Intuitive", "Critic"].map((agent) => (
                    <button
                      key={agent}
                      type="button"
                      onClick={() => setPrimaryAgent(agent)}
                      className={`p-3 text-center border-2 font-mono text-xs uppercase font-bold transition-all cursor-pointer ${
                        primaryAgent === agent
                          ? "bg-cubist-charcoal text-white border-cubist-charcoal"
                          : "bg-cubist-low text-cubist-charcoal border-cubist-charcoal/20 hover:border-cubist-charcoal"
                      }`}
                    >
                      {agent}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block font-mono text-xs uppercase font-bold text-cubist-charcoal">
                  Philosophical Manifesto (Optional)
                </label>
                <textarea
                  value={philosophicalIntent}
                  onChange={(e) => setPhilosophicalIntent(e.target.value)}
                  placeholder="In your words, why must we deconstruct the black box of artificial intelligence?"
                  rows={3}
                  className="w-full p-3 bg-cubist-low border-3 border-cubist-charcoal font-sans text-sm focus:outline-none focus:ring-2 focus:ring-cubist-yellow-dark resize-none"
                />
              </div>
            </div>

            {/* Submission */}
            <div className="pt-6 border-t border-cubist-charcoal/15 text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                id="submit-admissions-btn"
                className="w-full sm:w-auto bg-cubist-terracotta text-white font-mono text-sm uppercase tracking-widest px-12 py-5 cubist-border hover-ghost transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    COMPUTING CONCEPTUAL COORDINATES...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    SUBMIT ADMISSIONS CANDIDACY <Zap className="w-4 h-4 text-cubist-yellow" />
                  </span>
                )}
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* ADMISSION CARD */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full bg-cubist-bg cubist-border plane-shadow p-6 md:p-10 text-center relative overflow-hidden"
        >
          {/* Subtle decorative background canvas pattern */}
          <div className="absolute inset-0 opacity-15 pointer-events-none select-none">
            <div className="absolute -top-10 -right-10 w-48 h-48 border-4 border-cubist-terracotta rounded-full"></div>
            <div className="absolute bottom-20 -left-20 w-80 h-80 border-4 border-cubist-blue rotate-45"></div>
          </div>

          <div className="border-b-4 border-cubist-charcoal pb-6 mb-8 relative z-10">
            <Award className="w-16 h-16 text-cubist-terracotta mx-auto mb-4 animate-bounce" />
            <span className="font-mono text-xs uppercase font-black bg-cubist-yellow text-cubist-charcoal px-4 py-1.5 border-2 border-cubist-charcoal inline-block mb-3">
              ADMITTED AT LEVEL 12
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-black uppercase text-cubist-charcoal">
              Admissions Resolution
            </h1>
            <p className="font-mono text-xs text-cubist-sand uppercase mt-2">
              COHORT 12 SYNTHESIS ACCREDITATION
            </p>
          </div>

          <div className="max-w-md mx-auto bg-cubist-low p-6 md:p-8 cubist-border relative z-10 space-y-6 text-left">
            <div className="flex justify-between items-start border-b border-cubist-charcoal/15 pb-4">
              <div>
                <span className="block font-mono text-[9px] uppercase text-cubist-sand">Practitioner</span>
                <span className="font-display text-2xl font-extrabold text-cubist-charcoal uppercase">{admissionResult.name}</span>
              </div>
              <div className="text-right">
                <span className="block font-mono text-[9px] uppercase text-cubist-sand">Analytical Grade</span>
                <span className="font-mono text-xl font-black text-cubist-terracotta">{admissionResult.admissionScore}%</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <span className="block text-[9px] uppercase text-cubist-sand">Cognitive Focus</span>
                <span className="font-bold text-cubist-charcoal uppercase">{admissionResult.background}</span>
              </div>
              <div>
                <span className="block text-[9px] uppercase text-cubist-sand">Affinitive Agent</span>
                <span className="font-bold text-cubist-charcoal uppercase">{admissionResult.primaryAgent}</span>
              </div>
              <div>
                <span className="block text-[9px] uppercase text-cubist-sand">Admitted On</span>
                <span className="font-bold text-cubist-charcoal">{admissionResult.admittedAt}</span>
              </div>
              <div>
                <span className="block text-[9px] uppercase text-cubist-sand">Access Code</span>
                <span className="font-bold text-cubist-blue uppercase">CUBIST-12-{(Math.random() * 10000).toFixed(0)}</span>
              </div>
            </div>

            <div className="bg-cubist-bg border-l-4 border-cubist-yellow-dark p-3 text-xs italic font-serif text-cubist-charcoal leading-relaxed">
              "We have analysed your semantic dimensions. Your mind has a high synthesis resonance. You are hereby cleared to enter the Cubist Synthesis Workshop."
            </div>
          </div>

          <div className="mt-10 relative z-10 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onEnrollSuccess(admissionResult)}
              id="launch-workspace-btn"
              className="bg-cubist-charcoal text-white font-mono text-sm uppercase tracking-widest px-10 py-5 cubist-border hover-ghost transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              LAUNCH PORTAL WORKSPACE <Brain className="w-4 h-4 text-cubist-yellow" />
            </button>
            
            <button
              onClick={onBack}
              className="border-3 border-cubist-charcoal text-cubist-charcoal font-mono text-sm uppercase font-bold px-8 py-5 hover:bg-cubist-low transition-colors"
            >
              RETURN TO MAIN STAGE
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
