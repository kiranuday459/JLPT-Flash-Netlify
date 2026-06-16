import React, { useState, useCallback, useEffect, useRef } from "react";
import SkyBackground from "@/components/sky/SkyBackground";
import Sidebar from "@/components/flashcards/Sidebar";
import FlashcardView from "@/components/flashcards/FlashcardView";
import n5Vocab from "@/data/n5Vocab";
import n4Vocab from "@/data/n4Vocab";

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

export default function Home() {
  const [activeDeck, setActiveDeck] = useState("n5");
  const [mode, setMode] = useState("japanese");
  const [isMuted, setIsMuted] = useState(true);
  const [selectedLesson, setSelectedLesson] = useState("1");
  const [currentVocab, setCurrentVocab] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const speakTimeoutRef = useRef(null);

  const getVocabSource = useCallback(() => {
    return activeDeck === "n5" ? n5Vocab : n4Vocab;
  }, [activeDeck]);

  const speakText = useCallback((text, lang) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = 0.9;
    u.volume = 0.8;
    speechSynthesis.speak(u);
  }, []);

  const autoSpeak = useCallback(
    (vocab, idx, currentMode, muted) => {
      if (muted || !vocab[idx]) return;
      const v = vocab[idx];
      const text = currentMode === "japanese" ? v.japanese : v.english;
      const lang = currentMode === "japanese" ? "ja-JP" : "en-US";
      if (speakTimeoutRef.current) clearTimeout(speakTimeoutRef.current);
      speakTimeoutRef.current = setTimeout(() => speakText(text, lang), 300);
    },
    [speakText],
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

  // Initialize on deck change
  useEffect(() => {
    const source = getVocabSource();
    const keys = Object.keys(source);
    const defaultLesson = keys[0] || "1";
    deckSwitchedRef.current = true;
    setSelectedLesson(defaultLesson);
    initLesson(defaultLesson, source);
  }, [activeDeck]);

  // Initialize on lesson change (skip if triggered by deck switch)
  useEffect(() => {
    if (deckSwitchedRef.current) {
      deckSwitchedRef.current = false;
      return;
    }
    const source = getVocabSource();
    if (source[selectedLesson]) {
      initLesson(selectedLesson, source);
    }
  }, [selectedLesson]);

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
    }
  };

  const handleShuffle = () => {
    setCurrentVocab((v) => shuffle(v));
    setCurrentIndex(0);
    setIsFlipped(false);
    setStreak(0);
  };

  const handleReset = () => {
    const source = getVocabSource();
    initLesson(selectedLesson, source);
  };

  const handlePracticeAll = () => {
    const source = getVocabSource();
    const all = Object.values(source).flat();
    const shuffled = shuffle(all);
    setCurrentVocab(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
    setScore(0);
    setStreak(0);
  };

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

  const lessonOptions = activeDeck === "n5" ? n5Lessons : n4Lessons;

  return (
    <div className="min-h-screen relative">
      <SkyBackground />
      <Sidebar
        activeDeck={activeDeck}
        setActiveDeck={setActiveDeck}
        mode={mode}
        setMode={setMode}
        isMuted={isMuted}
        toggleMute={() => setIsMuted((m) => !m)}
        lessonOptions={lessonOptions}
        selectedLesson={selectedLesson}
        setSelectedLesson={setSelectedLesson}
        onShuffle={handleShuffle}
        onReset={handleReset}
        onPracticeAll={handlePracticeAll}
      />
      <FlashcardView
        vocab={currentVocab}
        currentIndex={currentIndex}
        isFlipped={isFlipped}
        onFlip={handleFlip}
        onPrev={handlePrev}
        onNext={handleNext}
        mode={mode}
        score={score}
        streak={streak}
        totalCards={currentVocab.length}
        activeDeck={activeDeck}
      />
    </div>
  );
}
