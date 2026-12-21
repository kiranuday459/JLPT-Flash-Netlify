import React, { useState, useCallback, useEffect, useRef } from "react";
import SkyBackground from "@/components/sky/SkyBackground";
import Sidebar from "@/components/flashcards/Sidebar";
import FlashcardView from "@/components/flashcards/FlashcardView";
import n5Vocab from "@/data/n5Vocab";
import n4Vocab from "@/data/n4Vocab";
import n3Vocab from "@/data/n3Vocab";
import n3VocabSomatame from "@/data/n3_vocab_somatame";
import n5Kanji from "@/data/n5Kanji";
import n4Kanji from "@/data/n4Kanji";
import n3Kanji from "@/data/n3Kanji";
import { n5Jukugo, n4Jukugo, n3Jukugo, n2Jukugo, n1Jukugo } from "@/data/jukugo";
import { X } from "lucide-react";
import confetti from "canvas-confetti";
import DictionarySearchModal from "@/components/search/DictionarySearchModal";
import CustomPracticeModal from "@/components/flashcards/CustomPracticeModal";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const n5Lessons = Object.keys(n5Vocab).map((k) => ({
  value: k,
  label: k === "26" ? "WH-Questions" : `Lesson ${k}`,
}));

const n4Lessons = Object.keys(n4Vocab).map((k) => ({
  value: k,
  label: `Lesson ${k}`,
}));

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

const n3Lessons = Object.keys(n3Vocab).map((k) => ({
  value: k,
  label: n3LessonNames[k] || `Lesson ${k}`,
}));

const n3SomatameLessons = Object.keys(n3VocabSomatame).map((k) => ({
  value: k,
  label: k,
}));

export default function Home() {
  const [activeDeck, setActiveDeck] = useState("n5");
  const currentKanjiSource = activeDeck === "n3" ? n3Kanji : activeDeck === "n5" ? n5Kanji : n4Kanji;
  const kanjiLessons = Object.keys(currentKanjiSource || {}).map((k) => ({
    value: k,
    label: `Lesson ${k}`,
  }));
  const [mode, setMode] = useState("japanese");
  const [isMuted, setIsMuted] = useState(true);
  const [studyType, setStudyType] = useState("vocab");
  const [selectedBookType, setSelectedBookType] = useState("shinkansen");
  const [selectedLesson, setSelectedLesson] = useState("1");
  const [selectedKanjiLesson, setSelectedKanjiLesson] = useState("none");
  const [selectedJukugo, setSelectedJukugo] = useState("none");
  const [currentVocab, setCurrentVocab] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [showWelcomePopup, setShowWelcomePopup] = useState(true);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [showCustomPracticeModal, setShowCustomPracticeModal] = useState(false);
  const speakTimeoutRef = useRef(null);
  const searchNavigationRef = useRef(false);

  useEffect(() => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#26ccff', '#a25afd', '#ff5e7e', '#88ff5a', '#fcff42', '#ffa62d', '#ff36ff']
    });

    const timer = setTimeout(() => {
      setShowWelcomePopup(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const getDataSource = useCallback(() => {
    if (studyType === "kanji") {
      if (activeDeck === "n3") return n3Kanji || {};
      return activeDeck === "n5" ? n5Kanji : n4Kanji;
    }
    if (activeDeck === "n3") {
      return selectedBookType === "somatame" ? n3VocabSomatame : n3Vocab;
    }
    return activeDeck === "n5" ? n5Vocab : n4Vocab;
  }, [activeDeck, studyType, selectedBookType]);

  const jukugoCacheRef = useRef({});

  const getJukugoData = useCallback((level) => {
    if (jukugoCacheRef.current[level]) {
      return jukugoCacheRef.current[level];
    }
    let source;
    if (level === "n5") source = n5Jukugo;
    else if (level === "n4") source = n4Jukugo;
    else if (level === "n3") source = n3Jukugo;
    else if (level === "n2") source = n2Jukugo;
    else if (level === "n1") source = n1Jukugo;

    const result = [];
    const seen = new Set();

    if (source) {
      const items = Array.isArray(source) ? source : Object.values(source).flat();
      items.forEach((item) => {
        if (!item) return;
        const kw = item.japanese || item.kanji || "";
        if (kw && !seen.has(kw)) {
          seen.add(kw);
          result.push({
            japanese: kw,
            hiragana: item.hiragana || item.kana || "",
            romaji: item.romaji || "",
            english: item.english || "",
            isJukugo: true,
          });
        }
      });
    }

    // Fallback to kanji examples if dedicated file is empty for N5/N4/N3
    if (result.length === 0) {
      let kanjiSource;
      if (level === "n5") kanjiSource = n5Kanji;
      else if (level === "n4") kanjiSource = n4Kanji;
      else if (level === "n3") kanjiSource = n3Kanji;

      if (kanjiSource) {
        const allKanji = Object.values(kanjiSource).flat();
        allKanji.forEach((k) => {
          if (k && k.examples) {
            k.examples.forEach((ex) => {
              const kw = ex.kanji || ex.japanese || "";
              if (kw && !seen.has(kw)) {
                seen.add(kw);
                result.push({
                  japanese: kw,
                  hiragana: ex.kana || ex.hiragana || "",
                  romaji: ex.romaji || "",
                  english: ex.english || "",
                  isJukugo: true,
                });
              }
            });
          }
        });
      }
    }

    jukugoCacheRef.current[level] = result;
    return result;
  }, []);

  const speakText = useCallback((text, lang) => {
    if (typeof window === "undefined" || !window.speechSynthesis || !text) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      u.rate = 0.9;
      u.volume = 0.8;
      speechSynthesis.speak(u);
    } catch {
      // Ignore speech synthesis errors gracefully
    }
  }, []);

  const autoSpeak = useCallback(
    (vocab, idx, currentMode, muted) => {
      if (muted || !vocab[idx]) return;
      const v = vocab[idx];
      const isJukugoCard = studyType === "jukugo" || v.isJukugo;
      const text = currentMode === "japanese" ? v.japanese : (isJukugoCard ? (v.hiragana || v.english) : v.english);
      const lang = currentMode === "japanese" ? "ja-JP" : (isJukugoCard ? "ja-JP" : "en-US");
      if (speakTimeoutRef.current) clearTimeout(speakTimeoutRef.current);
      speakTimeoutRef.current = setTimeout(() => speakText(text, lang), 300);
    },
    [speakText, studyType],
  );

  const initLesson = useCallback((lessonKey, source) => {
    const data = source[lessonKey] || [];
    const shuffled = shuffle(data);
    setCurrentVocab(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
    setScore(0);
    setStreak(0);
  }, []);

  const deckSwitchedRef = useRef(false);

  // Synchronized single-pass selection handlers
  const handleSelectDeck = useCallback((newDeck) => {
    setActiveDeck(newDeck);
    if (studyType === "kanji") {
      const source = newDeck === "n3" ? n3Kanji : newDeck === "n5" ? n5Kanji : n4Kanji;
      const keys = Object.keys(source || {});
      const defaultLesson = keys[0] || "1";
      setSelectedKanjiLesson(defaultLesson);
      setSelectedLesson("none");
      setSelectedJukugo("none");
      const data = source[defaultLesson] || [];
      setCurrentVocab(shuffle(data));
    } else if (studyType === "jukugo") {
      setSelectedJukugo(newDeck);
      setSelectedLesson("none");
      setSelectedKanjiLesson("none");
      const data = getJukugoData(newDeck);
      setCurrentVocab(shuffle(data));
    } else {
      setStudyType("vocab");
      const n3Source = selectedBookType === "somatame" ? n3VocabSomatame : n3Vocab;
      const source = newDeck === "n3" ? n3Source : newDeck === "n5" ? n5Vocab : n4Vocab;
      const keys = Object.keys(source || {});
      const defaultLesson = keys[0] || "1";
      setSelectedLesson(defaultLesson);
      setSelectedKanjiLesson("none");
      setSelectedJukugo("none");
      const data = source[defaultLesson] || [];
      setCurrentVocab(shuffle(data));
    }
    setCurrentIndex(0);
    setIsFlipped(false);
    setScore(0);
    setStreak(0);
  }, [studyType, selectedBookType, getJukugoData]);

  const handleSelectBookType = useCallback((val) => {
    setSelectedBookType(val);
    setStudyType("vocab");
    setSelectedKanjiLesson("none");
    setSelectedJukugo("none");
    const source = val === "somatame" ? n3VocabSomatame : n3Vocab;
    const keys = Object.keys(source || {});
    const defaultLesson = keys[0] || "1";
    setSelectedLesson(defaultLesson);
    const data = source[defaultLesson] || [];
    setCurrentVocab(shuffle(data));
    setCurrentIndex(0);
    setIsFlipped(false);
    setScore(0);
    setStreak(0);
  }, []);

  const handleSelectVocabLesson = useCallback((val) => {
    setSelectedLesson(val);
    if (val !== "none") {
      setStudyType("vocab");
      setSelectedKanjiLesson("none");
      setSelectedJukugo("none");
      const n3Source = selectedBookType === "somatame" ? n3VocabSomatame : n3Vocab;
      const source = activeDeck === "n3" ? n3Source : activeDeck === "n5" ? n5Vocab : n4Vocab;
      const data = source[val] || [];
      setCurrentVocab(shuffle(data));
    } else {
      setCurrentVocab([]);
    }
    setCurrentIndex(0);
    setIsFlipped(false);
    setScore(0);
    setStreak(0);
  }, [activeDeck, selectedBookType]);

  const handleSelectKanjiLesson = useCallback((val) => {
    setSelectedKanjiLesson(val);
    if (val !== "none") {
      setStudyType("kanji");
      setSelectedLesson("none");
      setSelectedJukugo("none");
      const source = activeDeck === "n3" ? n3Kanji : activeDeck === "n5" ? n5Kanji : n4Kanji;
      const data = source[val] || [];
      setCurrentVocab(shuffle(data));
    } else {
      setCurrentVocab([]);
    }
    setCurrentIndex(0);
    setIsFlipped(false);
    setScore(0);
    setStreak(0);
  }, [activeDeck]);

  const handleSelectJukugo = useCallback((val) => {
    setSelectedJukugo(val);
    if (val !== "none") {
      setStudyType("jukugo");
      setSelectedLesson("none");
      setSelectedKanjiLesson("none");
      const data = getJukugoData(val);
      setCurrentVocab(shuffle(data));
    } else {
      setCurrentVocab([]);
    }
    setCurrentIndex(0);
    setIsFlipped(false);
    setScore(0);
    setStreak(0);
  }, [getJukugoData]);

  // Initial load
  useEffect(() => {
    const data = n5Vocab["1"] || [];
    setCurrentVocab(shuffle(data));
  }, []);

  // Auto-speak on card change
  useEffect(() => {
    autoSpeak(currentVocab, currentIndex, mode, isMuted);
  }, [currentIndex, currentVocab, mode, isMuted, autoSpeak]);

  const handleFlip = () => setIsFlipped((f) => !f);

  const handleNext = () => {
    if (currentIndex < currentVocab.length - 1) {
      setCurrentIndex((i) => i + 1);
      setIsFlipped(false);
      setScore((s) => s + 1);
      setStreak((s) => s + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
      setIsFlipped(false);
      setScore((s) => Math.max(0, s - 1));
      setStreak((s) => Math.max(0, s - 1));
    }
  };

  const handleShuffle = () => {
    setCurrentVocab((v) => shuffle(v));
    setCurrentIndex(0);
    setIsFlipped(false);
    setStreak(0);
  };

  const handleReset = () => {
    if (studyType === "jukugo") {
      if (selectedJukugo !== "none") {
        const data = getJukugoData(selectedJukugo);
        const shuffled = shuffle(data);
        setCurrentVocab(shuffled);
        setCurrentIndex(0);
        setIsFlipped(false);
        setScore(0);
        setStreak(0);
      }
      return;
    }
    const source = getDataSource();
    const currentSelection = studyType === "kanji" ? selectedKanjiLesson : selectedLesson;
    if (currentSelection !== "none") {
      initLesson(currentSelection, source);
    }
  };

  const handlePracticeAll = () => {
    if (studyType === "jukugo") {
      if (selectedJukugo !== "none") {
        const data = getJukugoData(selectedJukugo);
        const shuffled = shuffle(data);
        setCurrentVocab(shuffled);
        setCurrentIndex(0);
        setIsFlipped(false);
        setScore(0);
        setStreak(0);
      }
      return;
    }
    const source = getDataSource();
    const all = Object.values(source).flat();
    const shuffled = shuffle(all);
    setCurrentVocab(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
    setScore(0);
    setStreak(0);
  };

  const handleStartCustomPractice = useCallback(({ level, category, selectedLessons }) => {
    setActiveDeck(level);
    setStudyType(category);

    let source = {};
    if (category === "jukugo") {
      if (level === "n5") source = { "1": n5Jukugo };
      else if (level === "n4") source = { "1": n4Jukugo };
      else if (level === "n3") source = { "1": n3Jukugo };
      else if (level === "n2") source = { "1": n2Jukugo };
      else if (level === "n1") source = { "1": n1Jukugo };
    } else if (category === "kanji") {
      if (level === "n5") source = n5Kanji;
      else if (level === "n4") source = n4Kanji;
      else if (level === "n3") source = n3Kanji;
    } else {
      if (level === "n5") source = n5Vocab;
      else if (level === "n4") source = n4Vocab;
      else if (level === "n3") source = n3Vocab;
    }

    const combined = [];
    selectedLessons.forEach((key) => {
      if (source[key] && Array.isArray(source[key])) {
        const mapped = source[key].map((item) =>
          category === "jukugo" ? { ...item, isJukugo: true } : item
        );
        combined.push(...mapped);
      }
    });

    const shuffled = shuffle(combined);
    setCurrentVocab(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
    setScore(0);
    setStreak(0);
    setSelectedLesson("none");
    setSelectedKanjiLesson("none");
    setSelectedJukugo("none");
  }, []);

  // Handle selecting a card from the Dictionary Search Modal
  const handleSelectSearchResult = useCallback((searchItem) => {
    const { deck, studyType, lessonKey, itemIndex } = searchItem;
    searchNavigationRef.current = true;
    deckSwitchedRef.current = true;

    setActiveDeck(deck);
    setStudyType(studyType);

    let source;
    if (studyType === "kanji") {
      source = deck === "n3" ? n3Kanji : deck === "n5" ? n5Kanji : n4Kanji;
      setSelectedKanjiLesson(lessonKey);
      setSelectedLesson("none");
      setSelectedJukugo("none");
    } else {
      if (deck === "n3") setSelectedBookType("shinkansen");
      source = deck === "n3" ? n3Vocab : deck === "n5" ? n5Vocab : n4Vocab;
      setSelectedLesson(lessonKey);
      setSelectedKanjiLesson("none");
      setSelectedJukugo("none");
    }

    const lessonData = (source && source[lessonKey]) || [];
    setCurrentVocab(lessonData);
    setCurrentIndex(itemIndex >= 0 && itemIndex < lessonData.length ? itemIndex : 0);
    setIsFlipped(false);
    setScore(0);
    setStreak(0);
  }, []);

  // Global Shortcuts: Ctrl+D / Ctrl+K (Dictionary Search), Ctrl+P (Custom Practice)
  useEffect(() => {
    const handleShortcut = (e) => {
      if (e.ctrlKey || e.metaKey) {
        const key = e.key.toLowerCase();
        if (key === "d" || key === "k") {
          e.preventDefault();
          setShowSearchModal((prev) => !prev);
        } else if (key === "p") {
          e.preventDefault();
          setShowCustomPracticeModal((prev) => !prev);
        }
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "Enter") {
        e.preventDefault();
        handleFlip();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentIndex, isFlipped, currentVocab.length]);

  const lessonOptions =
    activeDeck === "n5"
      ? n5Lessons
      : activeDeck === "n4"
      ? n4Lessons
      : selectedBookType === "somatame"
      ? n3SomatameLessons
      : n3Lessons;

  return (
    <div className="min-h-screen relative">
      <SkyBackground />
      <Sidebar
        activeDeck={activeDeck}
        onSelectDeck={handleSelectDeck}
        selectedBookType={selectedBookType}
        onSelectBookType={handleSelectBookType}
        lessonOptions={lessonOptions}
        selectedLesson={selectedLesson}
        onSelectVocabLesson={handleSelectVocabLesson}
        kanjiLessons={kanjiLessons}
        selectedKanjiLesson={selectedKanjiLesson}
        onSelectKanjiLesson={handleSelectKanjiLesson}
        selectedJukugo={selectedJukugo}
        onSelectJukugo={handleSelectJukugo}
        onPracticeAll={handlePracticeAll}
        onOpenSearch={() => setShowSearchModal(true)}
        onOpenCustomPractice={() => setShowCustomPracticeModal(true)}
      />
      <FlashcardView
        vocab={currentVocab}
        currentIndex={currentIndex}
        isFlipped={isFlipped}
        onFlip={handleFlip}
        onPrev={handlePrev}
        onNext={handleNext}
        onShuffle={handleShuffle}
        onReset={handleReset}
        mode={mode}
        setMode={setMode}
        isMuted={isMuted}
        toggleMute={() => setIsMuted((m) => !m)}
        studyType={studyType}
        score={score}
        streak={streak}
        totalCards={currentVocab.length}
        activeDeck={activeDeck}
        onOpenSearch={() => setShowSearchModal(true)}
        onOpenCustomPractice={() => setShowCustomPracticeModal(true)}
      />
      <DictionarySearchModal
        isOpen={showSearchModal}
        onClose={() => setShowSearchModal(false)}
        onSelectResult={handleSelectSearchResult}
      />
      <CustomPracticeModal
        isOpen={showCustomPracticeModal}
        onClose={() => setShowCustomPracticeModal(false)}
        onStartPractice={handleStartCustomPractice}
      />
      {/* Welcome Popup */}
      {showWelcomePopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
          <div className="relative bg-gradient-to-br from-[#0f1130] via-[#1a1b41] to-[#0a0a2a] border border-blue-400/40 rounded-3xl p-10 max-w-md w-full text-center shadow-2xl shadow-blue-500/30 animate-in fade-in zoom-in-95 duration-500 ease-out">
            <button
              onClick={() => setShowWelcomePopup(false)}
              className="absolute top-5 right-5 text-white/40 hover:text-white hover:bg-white/10 p-2 rounded-full transition-all duration-300"
            >
              <X size={24} />
            </button>
            <div className="text-6xl mb-6 animate-bounce">🎉</div>
            <h3 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 mb-6 font-heading drop-shadow-lg tracking-tight">
              Welcome Folks !
            </h3>
            <p className="text-2xl text-blue-100 font-medium mb-3 drop-shadow">
              <span className="text-yellow-400 font-bold">N5, N4 Kanji & Jukugo</span> is out !
            </p>
            <p className="text-xl text-white/80 font-semibold italic tracking-wide">
              Enjoy Learning 🚀
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
