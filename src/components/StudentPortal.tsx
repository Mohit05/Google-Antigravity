import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Brain,
  Layers,
  Cpu,
  Bookmark,
  Send,
  Sparkles,
  Zap,
  Info,
  Sliders,
  Play,
  RotateCcw,
  CheckCircle,
  HelpCircle,
  Clock,
  Trash2,
  BookOpen
} from "lucide-react";
import { EnrollmentState, SynthesizedConcept, AgentQuote, Lesson } from "../types";

interface StudentPortalProps {
  student: EnrollmentState;
  onLogout: () => void;
}

export default function StudentPortal({ student, onLogout }: StudentPortalProps) {
  const [activeTab, setActiveTab] = useState<"phase1" | "phase2" | "phase3" | "saved">("phase1");
  const [savedConcepts, setSavedConcepts] = useState<SynthesizedConcept[]>([]);

  // Load saved concepts from localStorage
  useEffect(() => {
    const raw = localStorage.getItem("cubist_saved_concepts");
    if (raw) {
      try {
        setSavedConcepts(JSON.parse(raw));
      } catch (e) {
        console.error("Error parsing saved concepts", e);
      }
    }
  }, []);

  // Save concepts to localStorage
  const saveConcept = (concept: SynthesizedConcept) => {
    const updated = [concept, ...savedConcepts];
    setSavedConcepts(updated);
    localStorage.setItem("cubist_saved_concepts", JSON.stringify(updated));
  };

  const deleteConcept = (id: string) => {
    const updated = savedConcepts.filter((c) => c.id !== id);
    setSavedConcepts(updated);
    localStorage.setItem("cubist_saved_concepts", JSON.stringify(updated));
  };

  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  // Load curriculum lessons from the backend
  useEffect(() => {
    fetch("/api/lessons")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load lessons");
        return res.json();
      })
      .then((data) => {
        setLessons(data);
        if (data.length > 0) {
          // Set first lesson by default to populate parameters
          setSelectedLesson(data[0]);
        }
      })
      .catch((err) => console.error("Error fetching lessons:", err));
  }, []);

  // --- PHASE 1 STATE & LOGIC (Self-Attention Visualizer) ---
  const [queryToken, setQueryToken] = useState("SYNTHESIS");
  const [temperature, setTemperature] = useState(0.5);
  const [queryWeight, setQueryWeight] = useState(0.8);
  const [keyOffset, setKeyOffset] = useState(0.3);
  const [valueMultiplier, setValueMultiplier] = useState(1.2);
  const tokens = ["MIND", "TRANSFORMER", "GEOMETRY", "SYNTHESIS", "COGNITION", "PLANE"];
  const [attentionWeights, setAttentionWeights] = useState<Record<string, number>>({});

  const calculateAttention = () => {
    // Generate pseudo self-attention weights based on sliders and the query token
    const rawScores = tokens.map((tok) => {
      // Base similarity
      let similarity = 0.2;
      if (tok === queryToken) similarity += 0.5 * queryWeight;
      if (tok === "MIND" && queryToken === "COGNITION") similarity += 0.4;
      if (tok === "GEOMETRY" && queryToken === "PLANE") similarity += 0.45;
      if (tok === "SYNTHESIS" && queryToken === "TRANSFORMER") similarity += 0.35;
      
      // Introduce slider variables
      similarity += keyOffset * 0.25;
      similarity *= valueMultiplier;

      // Apply exponent for Softmax logic
      return Math.exp(similarity / (temperature || 0.1));
    });

    const sum = rawScores.reduce((a, b) => a + b, 0);
    const normalized = tokens.reduce((acc, tok, i) => {
      acc[tok] = rawScores[i] / sum;
      return acc;
    }, {} as Record<string, number>);

    setAttentionWeights(normalized);
  };

  useEffect(() => {
    calculateAttention();
  }, [queryToken, temperature, queryWeight, keyOffset, valueMultiplier]);

  // --- PHASE 2 STATE & LOGIC (Synthesis Workspace - Gemini) ---
  const [prompt, setPrompt] = useState("");
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [currentResult, setCurrentResult] = useState<SynthesizedConcept | null>(null);
  const [hasApiKey, setHasApiKey] = useState(true);

  // Check backend health
  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => {
        setHasApiKey(data.hasApiKey);
      })
      .catch((err) => console.error("Error checking backend health", err));
  }, []);

  const handleSynthesize = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsSynthesizing(true);
    setErrorMsg("");
    setCurrentResult(null);

    try {
      const response = await fetch("/api/synthesize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: prompt.trim(),
          phase: 2,
          agents: ["Scribe", "Intuitive", "Critic"],
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "An error occurred during synthesis.");
      }

      const newConcept: SynthesizedConcept = {
        id: Math.random().toString(36).substring(7),
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        prompt: prompt.trim(),
        ...data,
      };

      setCurrentResult(newConcept);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to establish a neural synthesis stream.");
    } finally {
      setIsSynthesizing(false);
    }
  };

  // --- PHASE 3 STATE & LOGIC (Agent Assembly Sandbox) ---
  const [customQuery, setCustomQuery] = useState("");
  const [isAgentDebating, setIsAgentDebating] = useState(false);
  const [selectedAgents, setSelectedAgents] = useState<string[]>(["Scribe", "Intuitive", "Critic"]);
  const [agentCritiqueResult, setAgentCritiqueResult] = useState<AgentQuote[] | null>(null);

  const toggleAgent = (name: string) => {
    if (selectedAgents.includes(name)) {
      if (selectedAgents.length > 1) {
        setSelectedAgents(selectedAgents.filter((a) => a !== name));
      }
    } else {
      setSelectedAgents([...selectedAgents, name]);
    }
  };

  const handleAgentAssemble = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuery.trim()) return;

    setIsAgentDebating(true);
    setAgentCritiqueResult(null);

    try {
      const response = await fetch("/api/synthesize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: customQuery.trim(),
          phase: 3,
          agents: selectedAgents,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Agents failed to communicate.");
      }

      setAgentCritiqueResult(data.agenticCritique || []);
    } catch (err: any) {
      setAgentCritiqueResult([
        {
          agent: "System",
          dialogue: `The cohort encountered cognitive interference: ${err.message}. Please verify your network and secrets.`,
        },
      ]);
    } finally {
      setIsAgentDebating(false);
    }
  };

  return (
    <div className="min-h-screen bg-cubist-bg flex flex-col font-sans select-none text-left">
      {/* Header Dashboard Bar */}
      <header className="bg-cubist-charcoal text-white py-6 px-6 md:px-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b-4 border-cubist-charcoal sticky top-0 z-40">
        <div className="flex items-center gap-4">
          <div className="bg-cubist-yellow text-cubist-charcoal p-2.5 cubist-border">
            <Brain className="w-8 h-8" />
          </div>
          <div>
            <div className="font-display text-2xl md:text-3xl font-black uppercase tracking-tight text-white flex items-center gap-2">
              CUBIST AI <span className="text-cubist-yellow font-mono text-xs">STUDENT CORE</span>
            </div>
            <p className="font-mono text-[10px] text-cubist-sand uppercase tracking-wider">
              Student: {student.name} • Focus: {student.background} • Grade: {student.admissionScore}%
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onLogout}
            className="border-2 border-white px-5 py-2.5 font-mono text-xs uppercase font-bold text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            EXIT TO LANDING
          </button>
        </div>
      </header>

      {/* Main Panel Layout */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Navigation Rail Left */}
        <aside className="w-full lg:w-72 bg-cubist-low border-b-4 lg:border-b-0 lg:border-r-4 border-cubist-charcoal p-6 space-y-6">
          <div className="font-mono text-xs uppercase font-bold text-cubist-charcoal opacity-70">
            Navigation Rails
          </div>

          <nav className="flex flex-col gap-3">
            <button
              onClick={() => setActiveTab("phase1")}
              className={`w-full p-4 flex items-center gap-3 border-3 text-left font-mono text-xs uppercase font-black tracking-wide transition-all cursor-pointer ${
                activeTab === "phase1"
                  ? "bg-cubist-yellow text-cubist-charcoal border-cubist-charcoal translate-x-1"
                  : "bg-cubist-bg text-cubist-charcoal border-cubist-charcoal/20 hover:border-cubist-charcoal"
              }`}
            >
              <Sliders className="w-4 h-4" />
              01 • Theory Matrix
            </button>

            <button
              onClick={() => setActiveTab("phase2")}
              className={`w-full p-4 flex items-center gap-3 border-3 text-left font-mono text-xs uppercase font-black tracking-wide transition-all cursor-pointer ${
                activeTab === "phase2"
                  ? "bg-cubist-blue-container text-white border-cubist-charcoal translate-x-1"
                  : "bg-cubist-bg text-cubist-charcoal border-cubist-charcoal/20 hover:border-cubist-charcoal"
              }`}
            >
              <Sparkles className="w-4 h-4 text-cubist-yellow" />
              02 • Synthesis Lab
            </button>

            <button
              onClick={() => setActiveTab("phase3")}
              className={`w-full p-4 flex items-center gap-3 border-3 text-left font-mono text-xs uppercase font-black tracking-wide transition-all cursor-pointer ${
                activeTab === "phase3"
                  ? "bg-cubist-terracotta-container text-white border-cubist-charcoal translate-x-1"
                  : "bg-cubist-bg text-cubist-charcoal border-cubist-charcoal/20 hover:border-cubist-charcoal"
              }`}
            >
              <Cpu className="w-4 h-4" />
              03 • Agentic Assembly
            </button>

            <button
              onClick={() => setActiveTab("saved")}
              className={`w-full p-4 flex items-center gap-3 border-3 text-left font-mono text-xs uppercase font-black tracking-wide transition-all cursor-pointer ${
                activeTab === "saved"
                  ? "bg-cubist-charcoal text-white border-cubist-charcoal translate-x-1"
                  : "bg-cubist-bg text-cubist-charcoal border-cubist-charcoal/20 hover:border-cubist-charcoal"
              }`}
            >
              <Bookmark className="w-4 h-4 text-cubist-yellow" />
              Saved Archives ({savedConcepts.length})
            </button>
          </nav>

          <div className="pt-6 border-t border-cubist-charcoal/15 text-xs text-cubist-charcoal space-y-3 font-serif">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600 shrink-0" />
              <span>Cohort Registration: Approved</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-cubist-blue shrink-0" />
              <span>Grade: Outstanding</span>
            </div>
          </div>
        </aside>

        {/* Dynamic Workspace Right */}
        <main className="flex-1 p-6 md:p-10">
          <AnimatePresence mode="wait">
            {/* TAB 1: THEORY MATRIX (Self-Attention Visualizer) */}
            {activeTab === "phase1" && (
              <motion.div
                key="phase1"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                <div className="border-b-4 border-cubist-charcoal pb-4 text-left">
                  <h2 className="font-display text-3xl md:text-4xl font-black uppercase text-cubist-charcoal">
                    01 • Self-Attention & Latent Planes
                  </h2>
                  <p className="font-serif text-sm text-cubist-sand italic mt-1">
                    An interactive deconstruction of the self-attention mechanism. Adjust vectors to compute semantic correlation coordinates.
                  </p>
                </div>

                {/* Active Lessons / Syllabus Selector */}
                {lessons.length > 0 && (
                  <div className="bg-cubist-low p-5 cubist-border space-y-3 text-left">
                    <div className="flex justify-between items-center border-b border-cubist-charcoal/15 pb-2">
                      <span className="font-mono text-xs uppercase font-black text-cubist-charcoal flex items-center gap-1.5">
                        <BookOpen className="w-4 h-4 text-cubist-terracotta" />
                        Interactive Curriculum Syllabi
                      </span>
                      <span className="font-mono text-[10px] text-cubist-sand uppercase">
                        Select a coordinate lesson to auto-tune the simulator
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {lessons.map((les) => {
                        const isCurrent = selectedLesson?.id === les.id;
                        return (
                          <button
                            key={les.id}
                            type="button"
                            onClick={() => {
                              setSelectedLesson(les);
                              setQueryToken(les.queryToken);
                              setQueryWeight(les.queryWeight);
                              setKeyOffset(les.keyOffset);
                              setTemperature(les.temperature);
                            }}
                            className={`p-3.5 text-left border-2 transition-all cursor-pointer flex flex-col justify-between h-28 ${
                              isCurrent
                                ? "bg-cubist-charcoal text-white border-cubist-charcoal translate-x-0.5 -translate-y-0.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                                : "bg-white text-cubist-charcoal border-cubist-charcoal/15 hover:border-cubist-charcoal"
                            }`}
                          >
                            <div>
                              <span className="font-mono text-[8px] uppercase tracking-wider block opacity-75">
                                Phase 0{les.phase} • Lesson
                              </span>
                              <h4 className="font-display text-xs font-black uppercase line-clamp-1 mt-0.5">
                                {les.title}
                              </h4>
                            </div>
                            <p className="font-serif text-[10px] line-clamp-2 opacity-90 italic">
                              "{les.objective}"
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    {selectedLesson && (
                      <motion.div
                        key={selectedLesson.id}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white/80 p-3.5 border border-cubist-charcoal/10 font-serif text-xs leading-relaxed text-gray-700 mt-2 flex flex-col md:flex-row justify-between gap-4"
                      >
                        <div>
                          <strong className="font-mono text-[9px] uppercase text-cubist-terracotta block tracking-wide">
                            Active Lesson Deconstruction Coordinates
                          </strong>
                          {selectedLesson.deconstruction}
                        </div>
                        <div className="font-mono text-[9px] text-cubist-charcoal shrink-0 border-l border-cubist-charcoal/15 pl-4 flex flex-col justify-center space-y-0.5 uppercase">
                          <div>Query: <span className="font-bold text-cubist-terracotta">{selectedLesson.queryToken}</span></div>
                          <div>W_q: <span className="font-bold">{selectedLesson.queryWeight}</span> | W_k: <span className="font-bold">{selectedLesson.keyOffset}</span></div>
                          <div>Temp: <span className="font-bold">{selectedLesson.temperature}</span></div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                  {/* Left Parameter Panel */}
                  <div className="xl:col-span-1 bg-cubist-low p-6 cubist-border space-y-6">
                    <h3 className="font-display text-lg font-bold uppercase border-b-2 border-cubist-charcoal pb-2 flex items-center gap-2">
                      <Sliders className="w-5 h-5 text-cubist-terracotta" /> Core Weights
                    </h3>

                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="block font-mono text-xs uppercase font-bold text-cubist-charcoal">
                          Query Token Focus
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          {tokens.map((tok) => (
                            <button
                              key={tok}
                              onClick={() => setQueryToken(tok)}
                              className={`p-2 text-center border font-mono text-[10px] uppercase font-bold transition-all cursor-pointer ${
                                queryToken === tok
                                  ? "bg-cubist-charcoal text-white border-cubist-charcoal"
                                  : "bg-white text-cubist-charcoal border-cubist-charcoal/20 hover:border-cubist-charcoal"
                              }`}
                            >
                              {tok}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <label className="block font-mono text-xs uppercase font-bold text-cubist-charcoal">
                            Query Coefficient (W_q)
                          </label>
                          <span className="font-mono text-xs font-bold text-cubist-terracotta">{queryWeight}</span>
                        </div>
                        <input
                          type="range"
                          min="0.1"
                          max="2.0"
                          step="0.1"
                          value={queryWeight}
                          onChange={(e) => setQueryWeight(Number(e.target.value))}
                          className="w-full accent-cubist-charcoal cursor-pointer"
                        />
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <label className="block font-mono text-xs uppercase font-bold text-cubist-charcoal">
                            Key Dimension Offset (W_k)
                          </label>
                          <span className="font-mono text-xs font-bold text-cubist-blue">{keyOffset}</span>
                        </div>
                        <input
                          type="range"
                          min="0.0"
                          max="1.5"
                          step="0.1"
                          value={keyOffset}
                          onChange={(e) => setKeyOffset(Number(e.target.value))}
                          className="w-full accent-cubist-charcoal cursor-pointer"
                        />
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <label className="block font-mono text-xs uppercase font-bold text-cubist-charcoal">
                            Softmax Temperature (T)
                          </label>
                          <span className="font-mono text-xs font-bold text-cubist-yellow-dark">{temperature}</span>
                        </div>
                        <input
                          type="range"
                          min="0.1"
                          max="2.0"
                          step="0.1"
                          value={temperature}
                          onChange={(e) => setTemperature(Number(e.target.value))}
                          className="w-full accent-cubist-charcoal cursor-pointer"
                        />
                        <span className="block font-mono text-[9px] text-cubist-sand uppercase">
                          Lower temp sharpens focus; higher temp flattens attention across planes.
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Dynamic Matrix Visualizer */}
                  <div className="xl:col-span-2 bg-white p-6 cubist-border space-y-6 flex flex-col justify-between">
                    <div className="flex justify-between items-center border-b border-cubist-charcoal/10 pb-4">
                      <h3 className="font-display text-lg font-bold uppercase text-cubist-charcoal">
                        Computed Attention Vector
                      </h3>
                      <span className="font-mono text-xs uppercase font-bold bg-cubist-yellow px-3 py-1">
                        Softmax Distribution
                      </span>
                    </div>

                    {/* Attention Grid Visualization */}
                    <div className="space-y-6 py-6">
                      {tokens.map((tok) => {
                        const weight = attentionWeights[tok] || 0;
                        const isQuery = tok === queryToken;
                        return (
                          <div key={tok} className="space-y-2">
                            <div className="flex justify-between items-center font-mono text-xs">
                              <span className={`font-black ${isQuery ? "text-cubist-terracotta border-b-2 border-cubist-terracotta" : "text-cubist-charcoal"}`}>
                                {tok} {isQuery && "(QUERY)"}
                              </span>
                              <span className="font-bold text-cubist-charcoal">{(weight * 100).toFixed(1)}%</span>
                            </div>
                            
                            {/* SVG / Geometric Progress Bar representing Cubist Mosaic */}
                            <div className="h-6 bg-cubist-low border-2 border-cubist-charcoal overflow-hidden relative">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${weight * 100}%` }}
                                transition={{ type: "spring", stiffness: 80 }}
                                className={`h-full ${
                                  isQuery ? "bg-cubist-terracotta" : "bg-cubist-blue"
                                } opacity-90`}
                              />
                              {/* Geometric crosshairs overlay */}
                              <div className="absolute inset-0 flex justify-between pointer-events-none px-2 text-[8px] font-mono opacity-25">
                                <span>|</span><span>|</span><span>|</span><span>|</span><span>|</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="bg-cubist-low p-4 text-xs italic font-serif leading-relaxed border-l-4 border-cubist-blue text-cubist-charcoal">
                      Theoretical synthesis: By querying the token <strong className="font-mono text-cubist-terracotta">{queryToken}</strong> across latent coordinates, we observe overlaps representing attention planes. The projection illustrates physical distance in high-dimensional neural weights.
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 2: SYNTHESIS LAB (Real Gemini Deconstructor) */}
            {activeTab === "phase2" && (
              <motion.div
                key="phase2"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                <div className="border-b-4 border-cubist-charcoal pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h2 className="font-display text-3xl md:text-4xl font-black uppercase text-cubist-charcoal">
                      02 • Synthesis & Retrieval Lab
                    </h2>
                    <p className="font-serif text-sm text-cubist-sand italic mt-1">
                      Synthesize raw input into structural, multi-perspective Cubist AI doctrine using Gemini.
                    </p>
                  </div>
                </div>

                {/* API Key Health Notice */}
                {!hasApiKey && (
                  <div className="bg-cubist-yellow/25 border-3 border-cubist-yellow p-4 flex items-start gap-3">
                    <Info className="w-5 h-5 text-cubist-yellow-dark shrink-0 mt-0.5" />
                    <div className="text-xs space-y-1">
                      <span className="font-mono font-bold text-cubist-charcoal block uppercase">GEMINI_API_KEY NOT DETECTED</span>
                      <p className="font-serif text-cubist-charcoal leading-relaxed">
                        The local server is missing a <strong>GEMINI_API_KEY</strong> environment secret. Please navigate to the <strong>Settings &gt; Secrets</strong> panel in the AI Studio UI, configure your key, and restart. The app will utilize local mocks until a key is added.
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Synthesis Input Section */}
                  <div className="lg:col-span-1 bg-cubist-low p-6 cubist-border h-fit space-y-6">
                    <h3 className="font-display text-lg font-bold uppercase border-b-2 border-cubist-charcoal pb-2 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-cubist-yellow-dark" /> Input Plane
                    </h3>

                    <form onSubmit={handleSynthesize} className="space-y-4">
                      <div className="space-y-1">
                        <label className="block font-mono text-xs uppercase font-bold text-cubist-charcoal">
                          Concept/Statement
                        </label>
                        <p className="font-serif text-[11px] text-cubist-sand mb-2">
                          Write a prompt, idea, or challenge to fragment and synthesize.
                        </p>
                        <textarea
                          value={prompt}
                          onChange={(e) => setPrompt(e.target.value)}
                          required
                          placeholder="e.g. Can artificial agents exhibit genuine intuition, or is it just mathematical plane alignment?"
                          rows={4}
                          className="w-full p-3 bg-white border-3 border-cubist-charcoal font-sans text-sm focus:outline-none focus:ring-2 focus:ring-cubist-yellow focus:ring-offset-2 resize-none"
                        />
                        {/* Quick Start Presets */}
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {[
                            "Does self-attention model genuine intuition?",
                            "Deconstruct dynamic RAG pipelines.",
                            "Are agentic debates purely statistical?",
                          ].map((p) => (
                            <button
                              key={p}
                              type="button"
                              onClick={() => setPrompt(p)}
                              className="font-mono text-[9px] uppercase bg-white text-cubist-charcoal hover:bg-cubist-yellow px-2 py-1 border border-cubist-charcoal/25 hover:border-cubist-charcoal transition-all cursor-pointer rounded-none"
                            >
                              {p}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isSynthesizing}
                        id="deconstruct-concept-btn"
                        className="w-full bg-cubist-charcoal text-white font-mono text-xs uppercase tracking-widest py-4 cubist-border hover-ghost transition-all disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                      >
                        {isSynthesizing ? (
                          <>
                            <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            DECONSTRUCTING...
                          </>
                        ) : (
                          <>
                            DECONSTRUCT CONCEPT <Send className="w-4 h-4 text-cubist-yellow" />
                          </>
                        )}
                      </button>
                    </form>
                  </div>

                  {/* Results Panel */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* Loading/Blank State */}
                    {!currentResult && !isSynthesizing && !errorMsg && (
                      <div className="bg-white p-12 cubist-border text-center space-y-4">
                        <div className="w-16 h-16 bg-cubist-low rounded-full flex items-center justify-center mx-auto border-2 border-cubist-charcoal">
                          <Info className="w-8 h-8 text-cubist-sand" />
                        </div>
                        <h4 className="font-display text-xl font-bold uppercase text-cubist-charcoal">
                          Synthesis Awaiting Action
                        </h4>
                        <p className="font-serif text-sm text-cubist-sand max-w-sm mx-auto">
                          Submit a conceptual prompt on the left pane. The analytical engine will fragment your coordinates across syntactic planes.
                        </p>
                      </div>
                    )}

                    {/* Loading Visualizer State */}
                    {isSynthesizing && (
                      <div className="bg-white p-12 cubist-border space-y-6 text-center">
                        <div className="flex justify-center">
                          <div className="relative w-20 h-20">
                            <div className="absolute inset-0 border-4 border-cubist-low rounded-full"></div>
                            <div className="absolute inset-0 border-4 border-cubist-terracotta border-t-transparent rounded-full animate-spin"></div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-display text-lg font-bold uppercase text-cubist-charcoal animate-pulse">
                            Deconstructing Core Coordinates
                          </h4>
                          {/* Structured loading state comments */}
                          <div className="font-mono text-[10px] uppercase text-cubist-sand space-y-1">
                            <div>[SYSTEM] Aligning Syntactic Planes...</div>
                            <div className="text-cubist-blue">[COGNITION] Interacting with Agentic Cohorts...</div>
                            <div className="text-cubist-terracotta">[SYNTHESIS] Layering high-dimensional coordinates...</div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Error State */}
                    {errorMsg && (
                      <div className="bg-red-50 border-3 border-cubist-terracotta p-6 cubist-border space-y-3">
                        <div className="font-mono text-xs uppercase font-bold text-cubist-terracotta flex items-center gap-2">
                          <Zap className="w-5 h-5" /> Coordinate Interruption
                        </div>
                        <p className="font-serif text-sm text-cubist-charcoal leading-relaxed">
                          {errorMsg}
                        </p>
                        <p className="font-mono text-[10px] text-cubist-sand uppercase">
                          Action: Verify your secrets or retry in a few moments.
                        </p>
                      </div>
                    )}

                    {/* Real Result Display */}
                    {currentResult && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.99 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="space-y-6 text-left"
                      >
                        {/* Summary Block */}
                        <div className="bg-white p-6 cubist-border space-y-4">
                          <div className="flex justify-between items-start border-b border-cubist-charcoal/10 pb-3">
                            <div>
                              <span className="font-mono text-[9px] uppercase text-cubist-sand">Input Coordinate</span>
                              <h4 className="font-display text-xl font-bold uppercase text-cubist-charcoal">
                                "{currentResult.concept}"
                              </h4>
                            </div>
                            <button
                              onClick={() => {
                                saveConcept(currentResult);
                                alert("Fragment saved successfully in your archives.");
                              }}
                              className="bg-cubist-yellow text-cubist-charcoal font-mono text-[10px] uppercase font-black px-3 py-1.5 border-2 border-cubist-charcoal flex items-center gap-1 cursor-pointer"
                            >
                              <Bookmark className="w-3 h-3" /> ARCHIVE
                            </button>
                          </div>

                          {/* Syntactic Plane */}
                          <div className="space-y-1">
                            <span className="font-mono text-[10px] uppercase font-black text-cubist-terracotta block">
                              • Syntactic Plane of Perspective
                            </span>
                            <p className="font-serif text-sm text-cubist-charcoal leading-relaxed pl-3 border-l-2 border-cubist-terracotta">
                              {currentResult.syntacticPlane}
                            </p>
                          </div>

                          {/* Latent Coordinates */}
                          <div className="space-y-1 pt-2">
                            <span className="font-mono text-[10px] uppercase font-black text-cubist-blue block">
                              • Latent Space Coordinates
                            </span>
                            <p className="font-serif text-sm text-cubist-charcoal leading-relaxed pl-3 border-l-2 border-cubist-blue">
                              {currentResult.latentRepresentation}
                            </p>
                          </div>
                        </div>

                        {/* Staggered Debate/Critique Panel */}
                        <div className="bg-cubist-low p-6 cubist-border space-y-4">
                          <span className="font-mono text-xs uppercase font-black text-cubist-charcoal border-b-2 border-cubist-charcoal pb-1 block">
                            Agentic Critique Cohort Dialogue
                          </span>

                          <div className="space-y-4">
                            {currentResult.agenticCritique.map((q, idx) => {
                              const isScribe = q.agent === "Scribe";
                              const isIntuitive = q.agent === "Intuitive";
                              const isCritic = q.agent === "Critic";
                              let borderCol = "border-cubist-charcoal";
                              let nameBg = "bg-cubist-charcoal text-white";

                              if (isScribe) {
                                borderCol = "border-cubist-blue";
                                nameBg = "bg-cubist-blue text-white";
                              } else if (isIntuitive) {
                                borderCol = "border-cubist-yellow-dark";
                                nameBg = "bg-cubist-yellow text-cubist-charcoal";
                              } else if (isCritic) {
                                borderCol = "border-cubist-terracotta";
                                nameBg = "bg-cubist-terracotta text-white";
                              }

                              return (
                                <div key={idx} className={`p-4 bg-white border-2 ${borderCol} rounded-none space-y-1`}>
                                  <div className="flex justify-between items-center">
                                    <span className={`font-mono text-[10px] uppercase font-black px-2 py-0.5 ${nameBg}`}>
                                      Agent {q.agent}
                                    </span>
                                    <span className="font-mono text-[8px] text-cubist-sand">Perspective #{idx + 1}</span>
                                  </div>
                                  <p className="font-serif text-xs text-cubist-charcoal italic leading-relaxed pt-1">
                                    "{q.dialogue}"
                                  </p>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Ultimate Fragmented Synthesis */}
                        <div className="bg-cubist-charcoal text-white p-6 cubist-border">
                          <span className="font-mono text-[9px] uppercase font-bold text-cubist-yellow block mb-2">
                            FRAGMENTED SYNTHESIS DOCTRINE
                          </span>
                          <p className="font-display text-lg font-bold leading-relaxed">
                            {currentResult.fragmentedSynthesis}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 3: AGENTIC ASSEMBLY SANDBOX */}
            {activeTab === "phase3" && (
              <motion.div
                key="phase3"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                <div className="border-b-4 border-cubist-charcoal pb-4">
                  <h2 className="font-display text-3xl md:text-4xl font-black uppercase text-cubist-charcoal">
                    03 • Agentic Assembly
                  </h2>
                  <p className="font-serif text-sm text-cubist-sand italic mt-1">
                    Assemble your intellectual agent cohort and prompt a step-by-step cognitive deconstruction.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Agent Config Left */}
                  <div className="lg:col-span-1 bg-cubist-low p-6 cubist-border h-fit space-y-6">
                    <h3 className="font-display text-lg font-bold uppercase border-b-2 border-cubist-charcoal pb-2 flex items-center gap-2">
                      <Cpu className="w-5 h-5 text-cubist-terracotta" /> Config Cohort
                    </h3>

                    <div className="space-y-4">
                      <div>
                        <label className="block font-mono text-xs uppercase font-bold text-cubist-charcoal mb-2">
                          Select Active Minds
                        </label>
                        <div className="space-y-2">
                          {[
                            { name: "Scribe", desc: "Mathematical & technical alignment" },
                            { name: "Intuitive", desc: "Artistic, space and canvas mapping" },
                            { name: "Critic", desc: "Brutalist critique of system logic" },
                          ].map((ag) => {
                            const active = selectedAgents.includes(ag.name);
                            return (
                              <button
                                key={ag.name}
                                onClick={() => toggleAgent(ag.name)}
                                className={`w-full p-3 border-2 text-left font-mono text-xs uppercase transition-all cursor-pointer flex justify-between items-center ${
                                  active
                                    ? "bg-cubist-charcoal text-white border-cubist-charcoal"
                                    : "bg-white text-cubist-charcoal border-cubist-charcoal/20 hover:border-cubist-charcoal"
                                }`}
                              >
                                <div>
                                  <span className="font-black block">{ag.name}</span>
                                  <span className="font-serif text-[10px] lowercase text-cubist-sand italic block normal-case">
                                    {ag.desc}
                                  </span>
                                </div>
                                <span className="text-[10px] font-bold">
                                  {active ? "• ACTIVE" : "OFFLINE"}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <form onSubmit={handleAgentAssemble} className="space-y-3 pt-3 border-t border-cubist-charcoal/10">
                        <label className="block font-mono text-xs uppercase font-bold text-cubist-charcoal">
                          Debate Subject / Scenario
                        </label>
                        <textarea
                          value={customQuery}
                          onChange={(e) => setCustomQuery(e.target.value)}
                          required
                          placeholder="e.g. Can we synthesize visual cubism coordinates into neural transformer attention matrices?"
                          rows={3}
                          className="w-full p-2.5 bg-white border-3 border-cubist-charcoal font-sans text-xs focus:outline-none focus:ring-2 focus:ring-cubist-yellow resize-none"
                        />
                        {/* Quick Start Presets */}
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {[
                            "Is machine cubism an oxymoron?",
                            "Can transformer weights contain consciousness?",
                            "Should autonomous agents override humans?",
                          ].map((pq) => (
                            <button
                              key={pq}
                              type="button"
                              onClick={() => setCustomQuery(pq)}
                              className="font-mono text-[9px] uppercase bg-white text-cubist-charcoal hover:bg-cubist-yellow px-2 py-1 border border-cubist-charcoal/25 hover:border-cubist-charcoal transition-all cursor-pointer rounded-none"
                            >
                              {pq}
                            </button>
                          ))}
                        </div>

                        <button
                          type="submit"
                          disabled={isAgentDebating}
                          id="involve-cohort-btn"
                          className="w-full bg-cubist-charcoal text-white font-mono text-xs uppercase tracking-widest py-3.5 cubist-border hover-ghost transition-all disabled:opacity-50 cursor-pointer"
                        >
                          {isAgentDebating ? "CONVENING DEBATE..." : "INVOLVE COHORT"}
                        </button>
                      </form>
                    </div>
                  </div>

                  {/* Debate Stream Right */}
                  <div className="lg:col-span-2 space-y-6">
                    {!agentCritiqueResult && !isAgentDebating && (
                      <div className="bg-white p-12 cubist-border text-center space-y-4">
                        <HelpCircle className="w-12 h-12 text-cubist-sand mx-auto" />
                        <h4 className="font-display text-xl font-bold uppercase text-cubist-charcoal">
                          Awaiting Debate Subject
                        </h4>
                        <p className="font-serif text-sm text-cubist-sand max-w-sm mx-auto">
                          Choose active agents on the left, input a question, and let them deconstruct reality from multiple cognitive frames.
                        </p>
                      </div>
                    )}

                    {isAgentDebating && (
                      <div className="bg-white p-12 cubist-border space-y-4 text-center">
                        <div className="w-10 h-10 border-4 border-cubist-charcoal border-t-transparent rounded-full animate-spin mx-auto"></div>
                        <h4 className="font-display text-lg font-bold uppercase text-cubist-charcoal animate-pulse">
                          Assembling Multi-Agent Perspective
                        </h4>
                        <span className="block font-mono text-[10px] text-cubist-sand uppercase">
                          Routing messages between Scribe, Intuitive, and Critic...
                        </span>
                      </div>
                    )}

                    {agentCritiqueResult && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-4"
                      >
                        <div className="bg-cubist-charcoal text-white p-4 font-mono text-xs uppercase font-bold">
                          Stream Output: Analytical Debate Cohort
                        </div>

                        {agentCritiqueResult.map((q, idx) => {
                          const isScribe = q.agent === "Scribe";
                          const isIntuitive = q.agent === "Intuitive";
                          const isCritic = q.agent === "Critic";
                          let borderCol = "border-cubist-charcoal";
                          let nameBg = "bg-cubist-charcoal text-white";

                          if (isScribe) {
                            borderCol = "border-cubist-blue";
                            nameBg = "bg-cubist-blue text-white";
                          } else if (isIntuitive) {
                            borderCol = "border-cubist-yellow-dark";
                            nameBg = "bg-cubist-yellow text-cubist-charcoal";
                          } else if (isCritic) {
                            borderCol = "border-cubist-terracotta";
                            nameBg = "bg-cubist-terracotta text-white";
                          }

                          return (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, x: idx % 2 === 0 ? -10 : 10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.15 }}
                              className={`bg-white p-5 cubist-border border-2 ${borderCol} space-y-2 text-left`}
                            >
                              <div className="flex justify-between items-center border-b border-cubist-charcoal/5 pb-2">
                                <span className={`font-mono text-[9px] uppercase font-black px-2 py-0.5 ${nameBg}`}>
                                  {q.agent}
                                </span>
                                <span className="font-mono text-[8px] text-cubist-sand">STEP 0{idx + 1}</span>
                              </div>
                              <p className="font-serif text-sm text-cubist-charcoal leading-relaxed italic">
                                "{q.dialogue}"
                              </p>
                            </motion.div>
                          );
                        })}
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 4: SAVED ARCHIVES */}
            {activeTab === "saved" && (
              <motion.div
                key="saved"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8 animate-fade-in"
              >
                <div className="border-b-4 border-cubist-charcoal pb-4 flex justify-between items-center">
                  <div>
                    <h2 className="font-display text-3xl md:text-4xl font-black uppercase text-cubist-charcoal">
                      Saved Synthesis Archives
                    </h2>
                    <p className="font-serif text-sm text-cubist-sand italic mt-1">
                      Your historic deconstructed concept coordinates, saved locally on your canvas.
                    </p>
                  </div>
                </div>

                {savedConcepts.length === 0 ? (
                  <div className="bg-white p-12 cubist-border text-center space-y-4">
                    <Bookmark className="w-12 h-12 text-cubist-sand mx-auto" />
                    <h4 className="font-display text-xl font-bold uppercase text-cubist-charcoal">
                      Archives are Empty
                    </h4>
                    <p className="font-serif text-sm text-cubist-sand max-w-sm mx-auto">
                      Head to the <strong>Synthesis Lab</strong>, deconstruct a concept, and archive it to display here!
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {savedConcepts.map((item) => (
                      <div key={item.id} className="bg-white p-6 cubist-border plane-shadow flex flex-col justify-between space-y-4">
                        <div className="flex justify-between items-start border-b border-cubist-charcoal/10 pb-3">
                          <div>
                            <span className="font-mono text-[8px] uppercase text-cubist-sand">Concept Coordinate</span>
                            <h4 className="font-display text-lg font-bold uppercase text-cubist-charcoal">
                              "{item.concept}"
                            </h4>
                          </div>
                          <button
                            onClick={() => deleteConcept(item.id)}
                            className="text-cubist-terracotta hover:text-red-700 transition-colors cursor-pointer p-1"
                            title="Delete fragment"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="space-y-2">
                          <div className="text-[11px]">
                            <strong className="font-mono text-cubist-terracotta uppercase block">• Syntactic Plane</strong>
                            <p className="font-serif text-xs text-cubist-charcoal line-clamp-2 mt-0.5">{item.syntacticPlane}</p>
                          </div>
                          <div className="text-[11px]">
                            <strong className="font-mono text-cubist-blue uppercase block">• Latent Coordinates</strong>
                            <p className="font-serif text-xs text-cubist-charcoal line-clamp-2 mt-0.5">{item.latentRepresentation}</p>
                          </div>
                        </div>

                        <div className="bg-cubist-charcoal text-white p-3 font-display text-xs font-bold leading-normal">
                          {item.fragmentedSynthesis}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
