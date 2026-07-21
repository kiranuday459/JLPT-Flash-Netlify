import React, { useState } from "react";
import {
  Library,
  Menu,
  X,
  Zap,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function CustomSelect({ value, onChange, options, activeClass, isOpen, onToggle }) {
  const containerRef = React.useRef(null);

  React.useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        onToggle(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onToggle]);

  const selectedOption = options.find((opt) => opt.value === value);
  const displayLabel = selectedOption ? selectedOption.label : "--None--";

  const isViolet = activeClass.includes("violet");
  const isPink = activeClass.includes("pink");
  const isEmerald = activeClass.includes("emerald");

  const glowShadow = isOpen
    ? isViolet
      ? "shadow-[0_0_25px_rgba(139,92,246,0.25)] border-violet-500/60 bg-white/[0.08]"
      : isPink
      ? "shadow-[0_0_25px_rgba(236,72,153,0.25)] border-pink-500/60 bg-white/[0.08]"
      : isEmerald
      ? "shadow-[0_0_25px_rgba(16,185,129,0.25)] border-emerald-500/60 bg-white/[0.08]"
      : "shadow-[0_0_20px_rgba(255,255,255,0.1)] border-white/30 bg-white/[0.08]"
    : "shadow-[0_4px_12px_rgba(0,0,0,0.15)] border-white/10 hover:border-white/20 hover:bg-white/[0.06]";

  const neonGlowContainer = isViolet
    ? "shadow-[0_20px_50px_rgba(0,0,0,0.65),_0_0_25px_rgba(139,92,246,0.12)] border-violet-500/25"
    : isPink
    ? "shadow-[0_20px_50px_rgba(0,0,0,0.65),_0_0_25px_rgba(236,72,153,0.12)] border-pink-500/25"
    : isEmerald
    ? "shadow-[0_20px_50px_rgba(0,0,0,0.65),_0_0_25px_rgba(16,185,129,0.12)] border-emerald-500/25"
    : "shadow-[0_20px_50px_rgba(0,0,0,0.6),_0_0_20px_rgba(255,255,255,0.05)] border-white/15";

  return (
    <div className="relative w-full" ref={containerRef}>
      <button
        type="button"
        onClick={() => onToggle(!isOpen)}
        className={`w-full bg-white/[0.03] border text-white/90 py-2.5 px-4 rounded-xl text-sm font-semibold cursor-pointer focus:outline-none transition-all duration-300 backdrop-blur-lg flex justify-between items-center ${glowShadow}`}
      >
        <span className="truncate pr-2">{displayLabel}</span>
        <ChevronDown
          size={16}
          className={`text-white/40 flex-shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180 text-white/80" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute top-[calc(100%+8px)] left-0 right-0 bg-gradient-to-b from-[#0f1130]/90 to-[#07081e]/95 border rounded-2xl overflow-y-auto max-h-80 scrollbar-hide z-50 backdrop-blur-2xl ${neonGlowContainer}`}
          >
            <div className="py-1 px-1">
              {options.map((opt) => {
                const isSelected = opt.value === value;
                const optionActiveStyle = isSelected
                  ? isViolet
                    ? "bg-violet-500/20 text-violet-200 border-l-2 border-violet-400 pl-4 font-bold"
                    : isPink
                    ? "bg-pink-500/20 text-pink-200 border-l-2 border-pink-400 pl-4 font-bold"
                    : isEmerald
                    ? "bg-emerald-500/20 text-emerald-200 border-l-2 border-emerald-400 pl-4 font-bold"
                    : "bg-white/15 text-white pl-4 font-bold"
                  : isViolet
                  ? "text-white/70 hover:text-white hover:bg-violet-500/10 hover:pl-5 font-semibold"
                  : isPink
                  ? "text-white/70 hover:text-white hover:bg-pink-500/10 hover:pl-5 font-semibold"
                  : isEmerald
                  ? "text-white/70 hover:text-white hover:bg-emerald-500/10 hover:pl-5 font-semibold"
                  : "text-white/70 hover:text-white hover:bg-white/5 hover:pl-5 font-semibold";

                return (
                  <div
                    key={opt.value}
                    onClick={() => {
                      onChange({ target: { value: opt.value } });
                      onToggle(false);
                    }}
                    className={`w-full py-2.5 px-3 rounded-lg text-left text-sm cursor-pointer transition-all duration-200 mb-0.5 last:mb-0 ${optionActiveStyle}`}
                  >
                    {opt.label}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Sidebar({
  activeDeck,
  setActiveDeck,
  lessonOptions,
  selectedLesson,
  setSelectedLesson,
  kanjiLessons,
  selectedKanjiLesson,
  setSelectedKanjiLesson,
  selectedJukugo,
  setSelectedJukugo,
  onPracticeAll,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSelect, setOpenSelect] = useState(null);
  const hasActiveSelection = selectedLesson !== "none" || selectedKanjiLesson !== "none" || selectedJukugo !== "none";

  const sidebarContent = (
    <>
      {/* Mobile close */}
      <button
        onClick={() => setMobileOpen(false)}
        className="md:hidden absolute top-4 right-4 text-white/50 hover:text-white"
      >
        <X size={20} />
      </button>

      {/* Logo */}
      <div className="px-5 pt-6 pb-4 border-b border-white/8 text-center">
        <div className="flex items-center justify-center gap-2">
          <Zap size={22} className="text-amber-400" fill="currentColor" />
          <h2 className="font-heading text-lg font-bold text-white tracking-tight">
            日本語
          </h2>
        </div>
        <p className="text-[11px] font-semibold text-[#a69772] uppercase tracking-[0.15em] mt-2">
          MINNA NO NIHONGO
        </p>
      </div>

      {/* Deck Selector */}
      <div className="px-5 pt-5 pb-2">
        <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.1em] mb-3">
          Level
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => {
              setActiveDeck("n5");
              setMobileOpen(false);
            }}
            className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
              activeDeck === "n5"
                ? "bg-gradient-to-br from-emerald-400 to-green-600 text-white shadow-lg shadow-green-500/30 scale-105"
                : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/80"
            }`}
          >
            🌸 N5
          </button>
          <button
            onClick={() => {
              setActiveDeck("n4");
              setMobileOpen(false);
            }}
            className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
              activeDeck === "n4"
                ? "bg-gradient-to-br from-rose-400 to-orange-500 text-white shadow-lg shadow-rose-500/30 scale-105"
                : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/80"
            }`}
          >
            🔥 N4
          </button>
          <button
            onClick={() => {
              setActiveDeck("n3");
              setMobileOpen(false);
            }}
            className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
              activeDeck === "n3"
                ? "bg-gradient-to-br from-blue-400 to-cyan-600 text-white shadow-lg shadow-blue-500/30 scale-105"
                : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/80"
            }`}
          >
            ⭐ N3
          </button>
        </div>
      </div>



      {/* Lesson Select */}
      <div className={`px-5 pt-4 transition-all duration-300 relative ${
        openSelect === "vocab"
          ? "z-30 opacity-100"
          : hasActiveSelection && selectedLesson === "none"
          ? "opacity-35 hover:opacity-70 z-10"
          : "opacity-100 z-20"
      }`}>
        <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.1em] mb-2">
          Vocabulary
        </p>
        <CustomSelect
          value={selectedLesson}
          onChange={(e) => setSelectedLesson(e.target.value)}
          options={[{ value: "none", label: "--None--" }, ...lessonOptions]}
          activeClass="border-violet-500/50 ring-2 ring-violet-500/20"
          isOpen={openSelect === "vocab"}
          onToggle={(open) => setOpenSelect(open ? "vocab" : null)}
        />
      </div>

      {/* Kanji Select */}
      <div className={`px-5 pt-4 transition-all duration-300 relative ${
        openSelect === "kanji"
          ? "z-30 opacity-100"
          : hasActiveSelection && selectedKanjiLesson === "none"
          ? "opacity-35 hover:opacity-70 z-10"
          : "opacity-100 z-20"
      }`}>
        <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.1em] mb-2">
          Khanji
        </p>
        <CustomSelect
          value={selectedKanjiLesson}
          onChange={(e) => setSelectedKanjiLesson(e.target.value)}
          options={[{ value: "none", label: "--None--" }, ...kanjiLessons]}
          activeClass="border-pink-500/50 ring-2 ring-pink-500/20"
          isOpen={openSelect === "kanji"}
          onToggle={(open) => setOpenSelect(open ? "kanji" : null)}
        />
      </div>

      {/* Jukugo Select */}
      <div className={`px-5 pt-4 transition-all duration-300 relative ${
        openSelect === "jukugo"
          ? "z-30 opacity-100"
          : hasActiveSelection && selectedJukugo === "none"
          ? "opacity-35 hover:opacity-70 z-10"
          : "opacity-100 z-20"
      }`}>
        <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.1em] mb-2">
          Jukugo's
        </p>
        <CustomSelect
          value={selectedJukugo}
          onChange={(e) => setSelectedJukugo(e.target.value)}
          options={[
            { value: "none", label: "--None--" },
            { value: "n5", label: "N5" },
            { value: "n4", label: "N4" },
            { value: "n3", label: "N3" },
            { value: "n2", label: "N2" },
            { value: "n1", label: "N1" },
          ]}
          activeClass="border-emerald-500/50 ring-2 ring-emerald-500/20"
          isOpen={openSelect === "jukugo"}
          onToggle={(open) => setOpenSelect(open ? "jukugo" : null)}
        />
      </div>

      {/* Actions */}
      <div className="px-5 pt-5 mt-auto pb-6 flex flex-col gap-2">
        <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.1em] mb-1">
          Actions
        </p>

        <button
          onClick={onPracticeAll}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/25 hover:shadow-lg hover:shadow-emerald-500/35 hover:-translate-y-0.5 transition-all duration-200"
        >
          <Library size={16} /> Practice All
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 p-2.5 rounded-xl bg-white/10 backdrop-blur-lg border border-white/15 text-white"
      >
        <Menu size={22} />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/60 z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 bottom-0 w-[260px] z-50 md:z-30 flex flex-col bg-gradient-to-b from-[#0f1535] to-[#0a0e2a] border-r border-white/10 overflow-y-auto scrollbar-hide transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
