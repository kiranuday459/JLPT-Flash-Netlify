import React, { useState, useEffect, useRef } from "react";
import {
  Library,
  Menu,
  X,
  Zap,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function CustomSelect({ value, onChange, options, activeClass, isOpen, onToggle, alignLeft = false }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        onToggle(false);
      }
    }
    document.addEventListener("pointerdown", handleClickOutside);
    return () => document.removeEventListener("pointerdown", handleClickOutside);
  }, [isOpen, onToggle]);

  const selectedOption = options.find((opt) => opt.value === value);
  const displayLabel = selectedOption ? selectedOption.label : "--None--";

  const isViolet = activeClass.includes("violet");
  const isPink = activeClass.includes("pink");
  const isEmerald = activeClass.includes("emerald");

  const glowShadow = isOpen
    ? isViolet
      ? "shadow-[0_0_25px_rgba(139,92,246,0.25)] border-violet-400/60 bg-white/[0.12]"
      : isPink
      ? "shadow-[0_0_25px_rgba(236,72,153,0.25)] border-pink-400/60 bg-white/[0.12]"
      : isEmerald
      ? "shadow-[0_0_25px_rgba(16,185,129,0.25)] border-emerald-400/60 bg-white/[0.12]"
      : "shadow-[0_0_20px_rgba(255,255,255,0.15)] border-white/40 bg-white/[0.12]"
    : "shadow-[0_4px_12px_rgba(0,0,0,0.15)] border-white/15 hover:border-white/25 hover:bg-white/[0.08]";

  const neonGlowContainer = isViolet
    ? "shadow-[0_20px_50px_rgba(0,0,0,0.65),_0_0_25px_rgba(139,92,246,0.2)] border-violet-400/30"
    : isPink
    ? "shadow-[0_20px_50px_rgba(0,0,0,0.65),_0_0_25px_rgba(236,72,153,0.2)] border-pink-400/30"
    : isEmerald
    ? "shadow-[0_20px_50px_rgba(0,0,0,0.65),_0_0_25px_rgba(16,185,129,0.2)] border-emerald-400/30"
    : "shadow-[0_20px_50px_rgba(0,0,0,0.65),_0_0_25px_rgba(38,204,255,0.15)] border-cyan-400/20";

  const handleSelectOption = (optValue, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    onChange(optValue);
    onToggle(false);
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggle(!isOpen);
        }}
        className={`w-full bg-white/[0.05] border text-white/90 py-2.5 px-4 rounded-xl text-sm font-semibold cursor-pointer focus:outline-none transition-all duration-300 backdrop-blur-xl flex justify-center items-center text-center ${glowShadow}`}
      >
        <span className="truncate">{displayLabel}</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.12, ease: "easeOut" }}
            className={`absolute top-[calc(100%+8px)] left-0 right-0 bg-gradient-to-br from-[#1b3d68]/95 via-[#13446b]/90 to-[#0b213b]/95 backdrop-blur-2xl border border-cyan-400/20 border-t-white/30 rounded-2xl overflow-y-auto max-h-80 scrollbar-hide z-50 shadow-[0_20px_50px_rgba(0,0,0,0.65),_0_0_25px_rgba(38,204,255,0.15)] ${neonGlowContainer}`}
          >
            <div className="py-1 px-1">
              {options.map((opt) => {
                const isSelected = opt.value === value;
                const optionActiveStyle = isSelected
                  ? "bg-gradient-to-r from-[#394d8f] via-[#4158a6] to-[#2e3e78] text-white font-extrabold border-2 border-[#758de8] shadow-[0_4px_18px_rgba(65,88,166,0.6),_0_0_12px_rgba(117,141,232,0.35)] rounded-xl scale-[1.02]"
                  : "text-white/75 hover:text-white hover:bg-white/10 font-semibold rounded-xl hover:scale-[1.01]";

                return (
                  <div
                    key={opt.value}
                    onPointerDown={(e) => handleSelectOption(opt.value, e)}
                    onClick={(e) => handleSelectOption(opt.value, e)}
                    className={`w-full py-2.5 px-3 ${alignLeft ? "text-left" : "text-center"} text-sm cursor-pointer transition-all duration-150 mb-1 last:mb-0 ${optionActiveStyle}`}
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
  onSelectDeck,
  selectedBookType,
  onSelectBookType,
  lessonOptions,
  selectedLesson,
  onSelectVocabLesson,
  kanjiLessons,
  selectedKanjiLesson,
  onSelectKanjiLesson,
  selectedJukugo,
  onSelectJukugo,
  onPracticeAll,
  onOpenSearch,
  onOpenCustomPractice,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSelect, setOpenSelect] = useState(null);
  const hasActiveSelection = selectedLesson !== "none" || selectedKanjiLesson !== "none" || selectedJukugo !== "none";

  const sidebarContent = (
    <>
      <button
        onClick={() => setMobileOpen(false)}
        className="md:hidden absolute top-4 right-4 text-white/50 hover:text-white"
      >
        <X size={20} />
      </button>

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

      <div className="px-5 pt-5 pb-2">
        <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.1em] mb-3">
          Level
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => {
              onSelectDeck("n5");
              setMobileOpen(false);
            }}
            className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 cursor-pointer ${
              activeDeck === "n5"
                ? "bg-gradient-to-br from-emerald-400 to-green-600 text-white shadow-lg shadow-green-500/30 scale-105"
                : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/80"
            }`}
          >
            🌸 N5
          </button>
          <button
            onClick={() => {
              onSelectDeck("n4");
              setMobileOpen(false);
            }}
            className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 cursor-pointer ${
              activeDeck === "n4"
                ? "bg-gradient-to-br from-rose-400 to-orange-500 text-white shadow-lg shadow-rose-500/30 scale-105"
                : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/80"
            }`}
          >
            🔥 N4
          </button>
          <button
            onClick={() => {
              onSelectDeck("n3");
              setMobileOpen(false);
            }}
            className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 cursor-pointer ${
              activeDeck === "n3"
                ? "bg-gradient-to-br from-blue-400 to-cyan-600 text-white shadow-lg shadow-blue-500/30 scale-105"
                : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/80"
            }`}
          >
            ⭐ N3
          </button>
        </div>
      </div>

      {activeDeck === "n3" && (
        <div
          className={`px-5 pt-4 transition-all duration-300 relative ${
            openSelect === "bookType" ? "z-40 opacity-100" : "opacity-100 z-[25]"
          }`}
        >
          <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.1em] mb-2">
            Book Type
          </p>
          <CustomSelect
            value={selectedBookType}
            onChange={(val) => onSelectBookType(val)}
            options={[
              { value: "shinkansen", label: "Shinkansen" },
              { value: "somatame", label: "N3単語2000" },
            ]}
            activeClass="border-cyan-500/50 ring-2 ring-cyan-500/20"
            isOpen={openSelect === "bookType"}
            onToggle={(open) => setOpenSelect(open ? "bookType" : null)}
          />
        </div>
      )}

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
          onChange={(val) => onSelectVocabLesson(val)}
          options={[{ value: "none", label: "--None--" }, ...lessonOptions]}
          activeClass="border-violet-500/50 ring-2 ring-violet-500/20"
          isOpen={openSelect === "vocab"}
          onToggle={(open) => setOpenSelect(open ? "vocab" : null)}
          alignLeft={activeDeck === "n3" && selectedBookType === "somatame"}
        />
      </div>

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
          onChange={(val) => onSelectKanjiLesson(val)}
          options={[{ value: "none", label: "--None--" }, ...kanjiLessons]}
          activeClass="border-pink-500/50 ring-2 ring-pink-500/20"
          isOpen={openSelect === "kanji"}
          onToggle={(open) => setOpenSelect(open ? "kanji" : null)}
        />
      </div>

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
          onChange={(val) => onSelectJukugo(val)}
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

      <div className="px-5 pt-5 mt-auto pb-6 flex flex-col gap-2">
        <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.1em] mb-1">
          Actions
        </p>

        <button
          onClick={() => {
            if (onOpenCustomPractice) onOpenCustomPractice();
            setMobileOpen(false);
          }}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-md shadow-purple-500/25 hover:shadow-lg hover:shadow-purple-500/35 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
        >
          <SlidersHorizontal size={16} /> Custom Practice
        </button>

        <button
          onClick={() => {
            if (onOpenSearch) onOpenSearch();
            setMobileOpen(false);
          }}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/25 hover:shadow-lg hover:shadow-cyan-500/35 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
        >
          <Search size={16} /> Search Dictionary
        </button>

        <button
          onClick={onPracticeAll}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/25 hover:shadow-lg hover:shadow-emerald-500/35 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
        >
          <Library size={16} /> Practice All
        </button>
      </div>
    </>
  );

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 p-2.5 rounded-xl bg-white/10 backdrop-blur-lg border border-white/15 text-white cursor-pointer"
      >
        <Menu size={22} />
      </button>

      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/60 z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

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
