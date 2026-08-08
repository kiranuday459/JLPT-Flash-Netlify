import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  Search,
  X,
  Volume2,
  Sparkles,
  BookOpen,
  ChevronRight,
  ChevronLeft,
  ArrowLeft,
  RotateCw,
  Filter,
  ExternalLink,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import n5Vocab from "@/data/n5Vocab";
import n4Vocab from "@/data/n4Vocab";
import n3Vocab from "@/data/n3Vocab";
import n5Kanji from "@/data/n5Kanji";
import n4Kanji from "@/data/n4Kanji";
import n3Kanji from "@/data/n3Kanji";
import { n5Jukugo, n4Jukugo, n3Jukugo, n2Jukugo, n1Jukugo } from "@/data/jukugo";

const n3LessonNames = {
  "22": "Wago (Native) Verbs",
  "23": "Kango Verbs",
  "24": "Adjectives",
  "25": "Adverbs",
  "26": "Onomatopoeia",
  "27": "Confusable Kango Words",
  "28": "Synonym Pairs",
  "29": "Compound Words",
};

export default function DictionarySearchModal({ isOpen, onClose, onSelectResult }) {
  const [query, setQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedCard, setSelectedCard] = useState(null);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const inputRef = useRef(null);

  // Reset state when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        if (!selectedCard) inputRef.current?.focus();
      }, 50);
    } else {
      setQuery("");
      setSelectedCard(null);
      setIsCardFlipped(false);
    }
  }, [isOpen]);

  // Keyboard escape key listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        if (selectedCard) {
          setSelectedCard(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, selectedCard, onClose]);

  // Build complete search index
  const dictionaryIndex = useMemo(() => {
    const items = [];

    const processVocabDeck = (vocabObj, deckName) => {
      if (!vocabObj) return;
      Object.entries(vocabObj).forEach(([lessonKey, list]) => {
        if (!Array.isArray(list)) return;
        const lessonLabel =
          deckName === "n5" && lessonKey === "26"
            ? "WH-Questions"
            : deckName === "n3" && n3LessonNames[lessonKey]
            ? n3LessonNames[lessonKey]
            : `Lesson ${lessonKey}`;

        list.forEach((item, idx) => {
          items.push({
            id: `${deckName}-vocab-${lessonKey}-${idx}`,
            deck: deckName,
            studyType: "vocab",
            lessonKey,
            lessonLabel,
            itemIndex: idx,
            japanese: item.japanese || "",
            kanji: item.kanji || "",
            hiragana: item.japanese || "",
            romaji: item.romaji || "",
            english: item.english || "",
            raw: item,
          });
        });
      });
    };

    const processKanjiDeck = (kanjiObj, deckName) => {
      if (!kanjiObj) return;
      Object.entries(kanjiObj).forEach(([lessonKey, list]) => {
        if (!Array.isArray(list)) return;
        list.forEach((item, idx) => {
          items.push({
            id: `${deckName}-kanji-${lessonKey}-${idx}`,
            deck: deckName,
            studyType: "kanji",
            lessonKey,
            lessonLabel: `Lesson ${lessonKey}`,
            itemIndex: idx,
            japanese: item.japanese || "",
            kanji: item.japanese || "",
            hiragana: item.hiragana || item.kunyomiJa || item.onyomiJa || "",
            romaji: item.romaji || item.kunyomiRomaji || item.onyomiRomaji || "",
            english: item.english || "",
            onyomiJa: item.onyomiJa || "",
            kunyomiJa: item.kunyomiJa || "",
            icon: item.icon || "",
            examples: item.examples || [],
            raw: item,
          });
        });
      });
    };

    const processJukugoDeck = (jukugoSource, deckName) => {
      if (!jukugoSource) return;
      const list = Array.isArray(jukugoSource)
        ? jukugoSource
        : Object.values(jukugoSource).flat();

      list.forEach((item, idx) => {
        if (!item) return;
        const kw = item.japanese || item.kanji || "";
        if (!kw) return;
        const searchKey = [
          kw,
          item.hiragana || item.kana || "",
          item.romaji || "",
          item.english || "",
        ].filter(Boolean).join(" ").toLowerCase();

        items.push({
          id: `${deckName}-jukugo-${idx}`,
          deck: deckName,
          studyType: "jukugo",
          lessonKey: "1",
          lessonLabel: "Jukugo",
          itemIndex: idx,
          japanese: kw,
          kanji: kw,
          hiragana: item.hiragana || item.kana || "",
          romaji: item.romaji || "",
          english: item.english || "",
          isJukugo: true,
          searchKey,
          raw: item,
        });
      });
    };

    const processVocabDeckHelper = (vocabObj, deckName) => {
      if (!vocabObj) return;
      Object.entries(vocabObj).forEach(([lessonKey, list]) => {
        if (!Array.isArray(list)) return;
        const lessonLabel =
          deckName === "n5" && lessonKey === "26"
            ? "WH-Questions"
            : deckName === "n3" && n3LessonNames[lessonKey]
            ? n3LessonNames[lessonKey]
            : `Lesson ${lessonKey}`;

        list.forEach((item, idx) => {
          const searchKey = [
            item.japanese || "",
            item.kanji || "",
            item.romaji || "",
            item.english || "",
          ].filter(Boolean).join(" ").toLowerCase();

          items.push({
            id: `${deckName}-vocab-${lessonKey}-${idx}`,
            deck: deckName,
            studyType: "vocab",
            lessonKey,
            lessonLabel,
            itemIndex: idx,
            japanese: item.japanese || "",
            kanji: item.kanji || "",
            hiragana: item.japanese || "",
            romaji: item.romaji || "",
            english: item.english || "",
            searchKey,
            raw: item,
          });
        });
      });
    };

    const processKanjiDeckHelper = (kanjiObj, deckName) => {
      if (!kanjiObj) return;
      Object.entries(kanjiObj).forEach(([lessonKey, list]) => {
        if (!Array.isArray(list)) return;
        list.forEach((item, idx) => {
          const exStr = item.examples ? item.examples.map(ex => `${ex.kanji || ''} ${ex.kana || ''} ${ex.english || ''}`).join(" ") : "";
          const searchKey = [
            item.japanese || "",
            item.hiragana || item.kunyomiJa || item.onyomiJa || "",
            item.romaji || item.kunyomiRomaji || item.onyomiRomaji || "",
            item.english || "",
            item.onyomiJa || "",
            item.kunyomiJa || "",
            exStr
          ].filter(Boolean).join(" ").toLowerCase();

          items.push({
            id: `${deckName}-kanji-${lessonKey}-${idx}`,
            deck: deckName,
            studyType: "kanji",
            lessonKey,
            lessonLabel: `Lesson ${lessonKey}`,
            itemIndex: idx,
            japanese: item.japanese || "",
            kanji: item.japanese || "",
            hiragana: item.hiragana || item.kunyomiJa || item.onyomiJa || "",
            romaji: item.romaji || item.kunyomiRomaji || item.onyomiRomaji || "",
            english: item.english || "",
            onyomiJa: item.onyomiJa || "",
            kunyomiJa: item.kunyomiJa || "",
            icon: item.icon || "",
            examples: item.examples || [],
            searchKey,
            raw: item,
          });
        });
      });
    };

    processVocabDeckHelper(n5Vocab, "n5");
    processVocabDeckHelper(n4Vocab, "n4");
    processVocabDeckHelper(n3Vocab, "n3");

    processKanjiDeckHelper(n5Kanji, "n5");
    processKanjiDeckHelper(n4Kanji, "n4");
    processKanjiDeckHelper(n3Kanji, "n3");

    processJukugoDeck(n5Jukugo, "n5");
    processJukugoDeck(n4Jukugo, "n4");
    processJukugoDeck(n3Jukugo, "n3");
    processJukugoDeck(n2Jukugo, "n2");
    processJukugoDeck(n1Jukugo, "n1");

    return items;
  }, []);

  // Filter & search results
  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    return dictionaryIndex.filter((item) => {
      if (selectedFilter !== "all") {
        if (selectedFilter === "vocab" && item.studyType !== "vocab") return false;
        if (selectedFilter === "kanji" && item.studyType !== "kanji") return false;
        if (["n5", "n4", "n3"].includes(selectedFilter) && item.deck !== selectedFilter) return false;
      }

      return item.searchKey.includes(q);
    }).slice(0, 40);
  }, [query, selectedFilter, dictionaryIndex]);

  // Index of currently selected card within search results
  const selectedResultIndex = useMemo(() => {
    if (!selectedCard) return -1;
    return searchResults.findIndex((r) => r.id === selectedCard.id);
  }, [selectedCard, searchResults]);

  const speakWord = (text, lang = "ja-JP", e) => {
    if (e) e.stopPropagation();
    if (typeof window === "undefined" || !window.speechSynthesis || !text) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      u.rate = 0.9;
      speechSynthesis.speak(u);
    } catch {
      // Ignore speech errors
    }
  };

  const getDeckBadgeStyle = (deck) => {
    switch (deck) {
      case "n5":
        return "bg-emerald-500/20 text-emerald-300 border-emerald-500/40";
      case "n4":
        return "bg-amber-500/20 text-amber-300 border-amber-500/40";
      case "n3":
        return "bg-cyan-500/20 text-cyan-300 border-cyan-500/40";
      default:
        return "bg-white/10 text-white/70 border-white/20";
    }
  };

  const handleCardClickInList = (item) => {
    setSelectedCard(item);
    setIsCardFlipped(false);
    if (onSelectResult) {
      onSelectResult(item);
    }
  };

  const handlePrevResultCard = () => {
    if (selectedResultIndex > 0) {
      const prevItem = searchResults[selectedResultIndex - 1];
      setSelectedCard(prevItem);
      setIsCardFlipped(false);
      if (onSelectResult) onSelectResult(prevItem);
    }
  };

  const handleNextResultCard = () => {
    if (selectedResultIndex >= 0 && selectedResultIndex < searchResults.length - 1) {
      const nextItem = searchResults[selectedResultIndex + 1];
      setSelectedCard(nextItem);
      setIsCardFlipped(false);
      if (onSelectResult) onSelectResult(nextItem);
    }
  };

  const handleSearchInputChange = (e) => {
    setQuery(e.target.value);
    // Automatically return to search results list on typing
    if (selectedCard) {
      setSelectedCard(null);
    }
  };

  const popularChips = ["yama", "水", "check", "watashi", "sensei", "たべます", "車", "nansai"];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[120] bg-black/85 backdrop-blur-xl flex items-start justify-center pt-4 md:pt-10 px-4 pb-6 select-none">
          {/* Backdrop click to close */}
          <div className="absolute inset-0" onClick={onClose} />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl bg-gradient-to-br from-[#0f1535]/95 via-[#141c48]/95 to-[#0a0e2a]/95 border border-cyan-400/30 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.9),_0_0_35px_rgba(38,204,255,0.2)] overflow-hidden flex flex-col max-h-[90vh] z-10"
          >
            {/* Sticky Navigation Bar (Always Fixed at Top of Popup) */}
            <div className="sticky top-0 z-30 bg-gradient-to-b from-[#0f1535] via-[#141c48] to-[#0f1535]/95 border-b border-white/10 backdrop-blur-xl shadow-lg">
              {/* Search Input Box */}
              <div className="p-3.5 md:p-4.5 flex items-center gap-3">
                <Search size={22} className="text-cyan-400 flex-shrink-0 animate-pulse" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={handleSearchInputChange}
                  placeholder="Search Kanji, Romaji, English, Japanese..."
                  className="w-full bg-transparent text-white placeholder-white/40 text-base md:text-lg font-medium focus:outline-none"
                />
                {query && (
                  <button
                    onClick={() => {
                      setQuery("");
                      if (selectedCard) setSelectedCard(null);
                    }}
                    className="text-white/40 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10 cursor-pointer"
                    title="Clear search"
                  >
                    <X size={18} />
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="text-white/60 hover:text-white text-xs font-bold p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 ml-1 transition-all flex items-center justify-center cursor-pointer flex-shrink-0"
                  title="Close Dictionary (ESC)"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Filter Tabs Bar */}
              <div className="px-4 py-2 bg-black/40 border-t border-white/5 flex items-center gap-2 overflow-x-auto scrollbar-hide text-xs font-semibold">
                <span className="text-white/40 flex items-center gap-1 mr-1 flex-shrink-0">
                  <Filter size={13} /> Filter:
                </span>
                {[
                  { id: "all", label: "All Words" },
                  { id: "n5", label: "🌸 N5" },
                  { id: "n4", label: "🔥 N4" },
                  { id: "n3", label: "⭐ N3" },
                  { id: "vocab", label: "Vocab" },
                  { id: "kanji", label: "Kanji" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setSelectedFilter(tab.id);
                      if (selectedCard) setSelectedCard(null);
                    }}
                    className={`px-3 py-1 rounded-xl transition-all duration-200 whitespace-nowrap cursor-pointer ${
                      selectedFilter === tab.id
                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/30 scale-105"
                        : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
                {query && (
                  <span className="ml-auto text-cyan-300/80 text-xs font-bold whitespace-nowrap pl-2 flex-shrink-0">
                    {searchResults.length} {searchResults.length === 1 ? "match" : "matches"}
                  </span>
                )}
              </div>

              {/* Sub-header when viewing a Card inside Popup */}
              {selectedCard && (
                <div className="px-4 py-2 bg-white/[0.04] border-t border-white/10 flex items-center justify-between gap-3 text-xs animate-in fade-in duration-200">
                  <button
                    onClick={() => setSelectedCard(null)}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 hover:text-white font-bold transition-all border border-cyan-400/30 cursor-pointer"
                  >
                    <ArrowLeft size={14} /> <span>Back to Results</span>
                  </button>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${getDeckBadgeStyle(
                        selectedCard.deck
                      )}`}
                    >
                      {selectedCard.deck.toUpperCase()} {selectedCard.studyType}
                    </span>
                    <span className="text-white/70 font-semibold">{selectedCard.lessonLabel}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Scrollable Content Area */}
            <div className="flex-1 overflow-y-auto p-4 scrollbar-hide">
              {selectedCard ? (
                /* Card Detail View inside Modal */
                <div className="flex flex-col items-center justify-center space-y-4 py-2">
                  {/* Interactive Card */}
                  <div
                    className="flashcard-perspective cursor-pointer w-full max-w-[440px] h-[300px] md:h-[340px]"
                    onClick={() => setIsCardFlipped((f) => !f)}
                  >
                    <div
                      className={`flashcard-inner w-full h-full relative ${
                        isCardFlipped ? "flipped" : ""
                      }`}
                    >
                      {/* Front Card */}
                      <div
                        className="flashcard-face w-full h-full rounded-2xl flex flex-col items-center justify-center p-6 shadow-2xl border border-white/20"
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(86,171,47,0.95), rgba(168,230,207,0.95), rgba(79,172,254,0.95))",
                        }}
                      >
                        <div className={`font-heading font-bold text-gray-900 text-center leading-tight mb-2 ${
                          selectedCard.studyType === "jukugo" || selectedCard.isJukugo
                            ? (selectedCard.japanese && selectedCard.japanese.length > 3 ? "text-5xl md:text-6xl" : "text-6xl md:text-7xl")
                            : "text-5xl md:text-6xl"
                        }`}>
                          {selectedCard.kanji || selectedCard.japanese}
                        </div>

                        {selectedCard.kanji && selectedCard.kanji !== selectedCard.japanese && (
                          <div className="font-heading text-xl text-gray-800 font-semibold mb-1">
                            {selectedCard.japanese}
                          </div>
                        )}

                        {selectedCard.studyType !== "vocab" && selectedCard.romaji && (
                          <div className="font-body text-xs md:text-sm font-semibold text-gray-700/80 mt-3 tracking-wide">
                            {selectedCard.romaji}
                          </div>
                        )}

                        <div className="mt-4 text-xs text-gray-600/70 font-body">
                          Tap card to flip ✨
                        </div>
                      </div>

                      {/* Back Card */}
                      {selectedCard.studyType === "kanji" ? (
                        <div
                          className="flashcard-face flashcard-back w-full h-full rounded-2xl flex flex-col p-6 shadow-2xl border border-blue-400/20 text-white select-none text-left"
                          style={{ background: "#0c142b" }}
                        >
                          <div className="flex items-center w-full mb-3">
                            <div className="font-heading text-6xl md:text-7xl font-bold text-white leading-none mr-4 flex-shrink-0">
                              {selectedCard.japanese}
                            </div>
                            <div className="flex flex-col items-start gap-0.5 flex-shrink-0">
                              <div className="text-[#00e5a3] font-heading text-lg font-bold">
                                {selectedCard.hiragana}
                              </div>
                              <div className="text-white/80 text-sm font-semibold capitalize">
                                {selectedCard.english}
                              </div>
                              {selectedCard.romaji && (
                                <div className="text-[#00e5a3]/80 text-xs font-semibold tracking-wide">
                                  {selectedCard.romaji}
                                </div>
                              )}
                            </div>
                            {selectedCard.icon && (
                              <div className="flex-1 flex items-center justify-center text-5xl">
                                {selectedCard.icon}
                              </div>
                            )}
                          </div>

                          <div className="border-t border-white/10 w-full mb-2" />

                          <div className="grid grid-cols-2 gap-3 w-full text-left text-xs mb-2">
                            <div>
                              <span className="text-[10px] font-bold text-[#00e5a3]/80 uppercase">
                                Onyomi
                              </span>
                              <p className="font-bold text-white">{selectedCard.onyomiJa || "-"}</p>
                            </div>
                            <div className="border-l border-white/10 pl-3">
                              <span className="text-[10px] font-bold text-[#00e5a3]/80 uppercase">
                                Kunyomi
                              </span>
                              <p className="font-bold text-white">{selectedCard.kunyomiJa || "-"}</p>
                            </div>
                          </div>

                          {selectedCard.examples && selectedCard.examples.length > 0 && (
                            <div className="flex-1 overflow-y-auto scrollbar-hide text-xs pt-1 border-t border-dashed border-white/10">
                              <span className="text-[10px] font-bold text-[#00e5a3]/80 uppercase block mb-1">
                                Examples
                              </span>
                              <div className="flex flex-wrap items-center gap-2">
                                {selectedCard.examples.map((ex, i) => (
                                  <div key={i} className="flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded-lg border border-white/10">
                                    <span className="font-bold text-white">{ex.kanji}</span>
                                    <span className="text-[#00e5a3] text-[11px]">({ex.kana})</span>
                                    <span className="text-white/60 text-[11px]">{ex.english}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div
                          className="flashcard-face flashcard-back w-full h-full rounded-2xl flex flex-col items-center justify-center p-6 shadow-2xl border border-white/20 text-gray-900 select-none"
                          style={{
                            background:
                              "linear-gradient(135deg, rgba(255,154,158,0.95), rgba(254,207,239,0.95), rgba(254,207,239,0.95))",
                          }}
                        >
                          <div className="font-heading text-3xl md:text-4xl font-bold text-gray-900 text-center leading-tight">
                            {selectedCard.studyType === "jukugo" || selectedCard.isJukugo
                              ? selectedCard.hiragana || selectedCard.english
                              : selectedCard.english}
                          </div>
                          {selectedCard.studyType !== "vocab" && selectedCard.romaji && (
                            <div className="font-body text-xs md:text-sm font-semibold text-gray-700/80 mt-4 tracking-wide">
                              {selectedCard.romaji}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Controls Bar */}
                  <div className="flex items-center justify-center gap-2.5 w-full max-w-[440px]">
                    {selectedResultIndex > 0 && (
                      <button
                        onClick={handlePrevResultCard}
                        className="flex items-center gap-1 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all border border-white/10 cursor-pointer"
                        title="Previous result card"
                      >
                        <ChevronLeft size={16} /> Prev
                      </button>
                    )}

                    <button
                      onClick={() => setIsCardFlipped((f) => !f)}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold shadow-md shadow-amber-500/25 hover:shadow-lg transition-all cursor-pointer"
                    >
                      <RotateCw size={15} /> Flip Card
                    </button>

                    <button
                      onClick={(e) => speakWord(selectedCard.japanese || selectedCard.kanji, "ja-JP", e)}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs font-bold shadow-md shadow-pink-500/25 hover:shadow-lg transition-all cursor-pointer"
                    >
                      <Volume2 size={15} /> Listen
                    </button>

                    {selectedResultIndex >= 0 && selectedResultIndex < searchResults.length - 1 && (
                      <button
                        onClick={handleNextResultCard}
                        className="flex items-center gap-1 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all border border-white/10 cursor-pointer"
                        title="Next result card"
                      >
                        Next <ChevronRight size={16} />
                      </button>
                    )}
                  </div>

                  {/* Open in Main App Button */}
                  <div className="pt-2 text-center">
                    <button
                      onClick={() => {
                        if (onSelectResult) onSelectResult(selectedCard);
                        onClose();
                      }}
                      className="inline-flex items-center gap-1.5 text-xs text-cyan-300 hover:text-cyan-200 font-semibold hover:underline cursor-pointer"
                    >
                      <ExternalLink size={14} /> Close Dictionary & view in main app
                    </button>
                  </div>
                </div>
              ) : !query.trim() ? (
                /* Default empty query state */
                <div className="py-8 px-4 text-center flex flex-col items-center justify-center">
                  <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center text-cyan-300 mb-4 shadow-lg shadow-cyan-500/10">
                    <BookOpen size={28} />
                  </div>
                  <h4 className="text-white text-lg font-bold mb-1">
                    JLPT Dictionary Search
                  </h4>
                  <p className="text-white/60 text-xs md:text-sm max-w-md mb-6 leading-relaxed">
                    Search instantly across all JLPT N5, N4 & N3 decks by <span className="text-cyan-300 font-semibold">Kanji</span>, <span className="text-amber-300 font-semibold">Romaji</span>, <span className="text-pink-300 font-semibold">English</span>, or <span className="text-emerald-300 font-semibold">Japanese</span>.
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-2 max-w-lg">
                    <span className="text-white/40 text-xs w-full mb-1 flex items-center justify-center gap-1">
                      <Sparkles size={12} className="text-amber-400" /> Try popular searches:
                    </span>
                    {popularChips.map((chip) => (
                      <button
                        key={chip}
                        onClick={() => setQuery(chip)}
                        className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-400/40 text-white/80 hover:text-cyan-200 text-xs font-medium transition-all duration-200 hover:scale-105 cursor-pointer"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
              ) : searchResults.length === 0 ? (
                /* No search results */
                <div className="py-12 text-center text-white/60">
                  <div className="text-4xl mb-3">🔍</div>
                  <p className="text-base font-semibold text-white/80 mb-1">
                    No matching cards found for "{query}"
                  </p>
                  <p className="text-xs text-white/40">
                    Try searching in Romaji (e.g. <span className="text-cyan-300">yama</span>) or English (e.g. <span className="text-amber-300 font-semibold">mountain</span>).
                  </p>
                </div>
              ) : (
                /* Search Results List */
                <div className="space-y-2.5">
                  {searchResults.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => handleCardClickInList(item)}
                      className="group relative p-3.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-cyan-400/50 transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 shadow-sm hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-0.5"
                    >
                      {/* Left: Main details */}
                      <div className="flex-1 min-w-0 flex flex-col gap-1">
                        {/* Badges */}
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-md border uppercase tracking-wider ${getDeckBadgeStyle(
                              item.deck
                            )}`}
                          >
                            {item.deck.toUpperCase()} {item.studyType}
                          </span>
                          <span className="text-[10px] font-semibold text-white/50 bg-white/5 px-2 py-0.5 rounded-md border border-white/10">
                            {item.lessonLabel}
                          </span>
                          {item.icon && <span className="text-xs">{item.icon}</span>}
                        </div>

                        {/* Terms */}
                        <div className="flex items-baseline gap-2.5 mt-0.5 flex-wrap">
                          <span className="text-white font-bold text-lg md:text-xl tracking-tight">
                            {item.kanji || item.japanese}
                          </span>
                          {item.kanji && item.kanji !== item.japanese && (
                            <span className="text-cyan-300/90 text-sm font-semibold">
                              ({item.japanese})
                            </span>
                          )}
                          {item.studyType !== "vocab" && item.romaji && (
                            <span className="text-white/60 text-xs font-mono">
                              {item.romaji}
                            </span>
                          )}
                        </div>

                        {/* English Meaning / Hiragana */}
                        <p className="text-amber-300/90 text-xs md:text-sm font-medium truncate">
                          {item.studyType === "jukugo" || item.isJukugo
                            ? item.hiragana || item.english
                            : item.english}
                        </p>

                        {/* Onyomi / Kunyomi for Kanji */}
                        {item.studyType === "kanji" && (item.onyomiJa || item.kunyomiJa) && (
                          <div className="flex items-center gap-3 text-[11px] text-white/50 mt-0.5">
                            {item.onyomiJa && (
                              <span>
                                On: <strong className="text-cyan-300">{item.onyomiJa}</strong>
                              </span>
                            )}
                            {item.kunyomiJa && (
                              <span>
                                Kun: <strong className="text-emerald-300">{item.kunyomiJa}</strong>
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Right: Actions */}
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <button
                          onClick={(e) => speakWord(item.japanese || item.kanji, "ja-JP", e)}
                          className="p-2 rounded-xl bg-white/5 hover:bg-cyan-500/20 text-white/70 hover:text-cyan-300 border border-white/10 hover:border-cyan-400/40 transition-all cursor-pointer"
                          title="Listen to pronunciation"
                        >
                          <Volume2 size={16} />
                        </button>
                        <div className="p-2 rounded-xl bg-cyan-500/10 group-hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/20 group-hover:border-cyan-400/50 transition-all flex items-center gap-1 text-xs font-bold">
                          <span>View Card</span>
                          <ChevronRight size={16} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Sticky Footer */}
            <div className="px-5 py-2.5 bg-black/50 border-t border-white/10 flex items-center justify-between text-[11px] text-white/40 font-body">
              <span>
                {selectedCard
                  ? "Sticky Search Bar active · Type anytime to search another word"
                  : "Press ESC or click X to exit dictionary"}
              </span>
              <span>Minna no Nihongo · Search Dictionary</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
