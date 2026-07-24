import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SlidersHorizontal,
  X,
  Check,
  CheckSquare,
  Square,
  Play,
  Sparkles,
  BookOpen,
  Layers,
} from "lucide-react";
import n5Vocab from "@/data/n5Vocab";
import n4Vocab from "@/data/n4Vocab";
import n3Vocab from "@/data/n3Vocab";
import n5Kanji from "@/data/n5Kanji";
import n4Kanji from "@/data/n4Kanji";
import n3Kanji from "@/data/n3Kanji";
import { n5Jukugo, n4Jukugo, n3Jukugo, n2Jukugo, n1Jukugo } from "@/data/jukugo";

const n3LessonNames = {
  "22": "Wago Verbs",
  "23": "Kango Verbs",
  "24": "Adjectives",
  "25": "Adverbs",
  "26": "Onomatopoeia",
  "27": "Confusable Kango",
  "28": "Synonym Pairs",
  "29": "Compound Words",
};

export default function CustomPracticeModal({ isOpen, onClose, onStartPractice }) {
  const [selectedLevel, setSelectedLevel] = useState("n5");
  const [selectedCategory, setSelectedCategory] = useState("vocab");
  const [selectedLessons, setSelectedLessons] = useState([]);

  // Available categories for selected level
  const availableCategories = useMemo(() => {
    if (["n2", "n1"].includes(selectedLevel)) {
      return [{ id: "jukugo", label: "Jukugo" }];
    }
    return [
      { id: "vocab", label: "Vocab" },
      { id: "kanji", label: "Kanji" },
      { id: "jukugo", label: "Jukugo" },
    ];
  }, [selectedLevel]);

  // Adjust category if not available when switching level
  useEffect(() => {
    if (["n2", "n1"].includes(selectedLevel) && selectedCategory !== "jukugo") {
      setSelectedCategory("jukugo");
    }
  }, [selectedLevel, selectedCategory]);

  // Get data source for active level & category
  const activeSource = useMemo(() => {
    if (selectedCategory === "jukugo") {
      if (selectedLevel === "n5") return { "1": n5Jukugo };
      if (selectedLevel === "n4") return { "1": n4Jukugo };
      if (selectedLevel === "n3") return { "1": n3Jukugo };
      if (selectedLevel === "n2") return { "1": n2Jukugo };
      if (selectedLevel === "n1") return { "1": n1Jukugo };
      return {};
    }
    if (selectedCategory === "kanji") {
      if (selectedLevel === "n5") return n5Kanji;
      if (selectedLevel === "n4") return n4Kanji;
      if (selectedLevel === "n3") return n3Kanji;
      return {};
    }
    // Vocab
    if (selectedLevel === "n5") return n5Vocab;
    if (selectedLevel === "n4") return n4Vocab;
    if (selectedLevel === "n3") return n3Vocab;
    return {};
  }, [selectedLevel, selectedCategory]);

  // List of all lesson keys & counts for current level + category
  const lessonsList = useMemo(() => {
    if (!activeSource) return [];
    return Object.entries(activeSource).map(([key, items]) => {
      let label = key;
      if (selectedCategory === "vocab") {
        if (selectedLevel === "n5" && key === "26") label = "WH-Questions";
        else if (selectedLevel === "n3" && n3LessonNames[key]) label = n3LessonNames[key];
      } else if (selectedCategory === "jukugo") {
        label = "All Jukugos";
      }

      const count = Array.isArray(items) ? items.length : 0;
      return { key, label, count };
    });
  }, [activeSource, selectedLevel, selectedCategory]);

  // Reset selected lessons whenever level or category changes
  useEffect(() => {
    if (lessonsList.length > 0) {
      setSelectedLessons(lessonsList.map((l) => l.key));
    } else {
      setSelectedLessons([]);
    }
  }, [lessonsList]);

  // Toggle single lesson
  const toggleLesson = (key) => {
    setSelectedLessons((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  // Select all lessons
  const handleSelectAll = () => {
    setSelectedLessons(lessonsList.map((l) => l.key));
  };

  // Clear all lessons
  const handleClearAll = () => {
    setSelectedLessons([]);
  };

  // Total selected card count
  const totalSelectedCards = useMemo(() => {
    return lessonsList
      .filter((l) => selectedLessons.includes(l.key))
      .reduce((sum, l) => sum + l.count, 0);
  }, [lessonsList, selectedLessons]);

  // Handle Practice submit
  const handleSubmit = () => {
    if (selectedLessons.length === 0) return;
    onStartPractice({
      level: selectedLevel,
      category: selectedCategory,
      selectedLessons,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 select-none">
          {/* Backdrop click */}
          <div className="absolute inset-0" onClick={onClose} />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: -15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: -15 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl bg-gradient-to-br from-[#0f1738]/95 via-[#141d4c]/95 to-[#0b102b]/95 border border-cyan-400/30 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.85),_0_0_35px_rgba(38,204,255,0.2)] overflow-hidden flex flex-col max-h-[88vh] z-10"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between bg-white/5 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-2xl bg-cyan-500/20 border border-cyan-400/30 text-cyan-400">
                  <SlidersHorizontal size={20} />
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-bold text-white tracking-wide">
                    Custom Practice
                  </h3>
                  <p className="text-xs text-white/50">
                    Select multiple lessons to practice together
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="text-white/50 hover:text-white transition-colors p-1.5 rounded-xl hover:bg-white/10 cursor-pointer"
                title="Close"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content Container */}
            <div className="p-5 overflow-y-auto space-y-5 flex-1 scrollbar-thin scrollbar-thumb-white/20">
              {/* Level Selection Tabs */}
              <div>
                <label className="text-xs font-bold text-white/60 uppercase tracking-wider mb-2 block">
                  1. Select Level
                </label>
                <div className="grid grid-cols-5 gap-2 bg-black/40 p-1.5 rounded-2xl border border-white/10">
                  {[
                    { id: "n5", label: "🌸 N5" },
                    { id: "n4", label: "🔥 N4" },
                    { id: "n3", label: "⭐ N3" },
                    { id: "n2", label: "💎 N2" },
                    { id: "n1", label: "👑 N1" },
                  ].map((lvl) => (
                    <button
                      key={lvl.id}
                      onClick={() => setSelectedLevel(lvl.id)}
                      className={`py-2 px-1 text-xs md:text-sm font-bold rounded-xl transition-all cursor-pointer text-center ${
                        selectedLevel === lvl.id
                          ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/30 border border-cyan-400/40 scale-[1.02]"
                          : "text-white/60 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {lvl.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category Selection Tabs */}
              <div>
                <label className="text-xs font-bold text-white/60 uppercase tracking-wider mb-2 block">
                  2. Select Category
                </label>
                <div className="flex items-center gap-2 bg-black/40 p-1.5 rounded-2xl border border-white/10">
                  {availableCategories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`flex-1 py-2 px-3 text-xs md:text-sm font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 ${
                        selectedCategory === cat.id
                          ? "bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-md shadow-purple-500/30 border border-purple-400/40"
                          : "text-white/60 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {cat.id === "vocab" && <BookOpen size={14} />}
                      {cat.id === "kanji" && <Sparkles size={14} />}
                      {cat.id === "jukugo" && <Layers size={14} />}
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Lessons Multi-Select Section */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <label className="text-xs font-bold text-white/60 uppercase tracking-wider">
                    3. Select Lessons ({selectedLessons.length}/{lessonsList.length})
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleSelectAll}
                      className="text-[11px] font-bold text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1 cursor-pointer bg-cyan-400/10 hover:bg-cyan-400/20 px-2.5 py-1 rounded-lg border border-cyan-400/20"
                    >
                      <CheckSquare size={13} /> Select All
                    </button>
                    <button
                      onClick={handleClearAll}
                      className="text-[11px] font-bold text-white/40 hover:text-white/70 transition-colors flex items-center gap-1 cursor-pointer bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-lg border border-white/10"
                    >
                      <Square size={13} /> Clear
                    </button>
                  </div>
                </div>

                {/* Lesson Pills Grid */}
                {lessonsList.length === 0 ? (
                  <div className="p-6 text-center text-white/40 text-xs bg-black/20 rounded-2xl border border-white/5">
                    No lessons available for this combination.
                  </div>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2 max-h-56 overflow-y-auto pr-1">
                    {lessonsList.map((lesson) => {
                      const isSelected = selectedLessons.includes(lesson.key);
                      const isSpecialText = isNaN(Number(lesson.label));
                      return (
                        <button
                          key={lesson.key}
                          onClick={() => toggleLesson(lesson.key)}
                          className={`p-2 rounded-xl border text-center transition-all duration-200 cursor-pointer flex flex-col items-center justify-center relative ${
                            isSelected
                              ? "bg-cyan-500/20 border-cyan-400/60 text-white shadow-sm shadow-cyan-500/20"
                              : "bg-white/5 border-white/10 text-white/60 hover:text-white hover:bg-white/10"
                          }`}
                        >
                          {isSelected && (
                            <div className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-cyan-400 text-black flex items-center justify-center">
                              <Check size={10} strokeWidth={3} />
                            </div>
                          )}
                          <p className={`font-bold truncate ${isSpecialText ? 'text-[11px] leading-tight' : 'text-base'}`}>
                            {lesson.label}
                          </p>
                          <p className="text-[9px] text-white/40">{lesson.count} cards</p>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Footer / Submit Button */}
            <div className="p-4 border-t border-white/10 bg-black/40 flex items-center justify-between gap-3">
              <div className="text-xs text-white/60 font-semibold pl-1">
                Total: <span className="text-cyan-400 font-bold">{totalSelectedCards}</span> cards
              </div>

              <button
                onClick={handleSubmit}
                disabled={selectedLessons.length === 0}
                className={`px-6 py-2.5 rounded-xl text-xs md:text-sm font-bold flex items-center gap-2 transition-all duration-200 shadow-lg cursor-pointer ${
                  selectedLessons.length > 0
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white shadow-emerald-500/30 hover:scale-[1.03] active:scale-95"
                    : "bg-white/10 text-white/30 cursor-not-allowed border border-white/10"
                }`}
              >
                <Play size={16} className="fill-current" />
                Practice ({totalSelectedCards})
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
