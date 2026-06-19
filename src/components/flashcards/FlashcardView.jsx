import React from "react";
import { ChevronLeft, ChevronRight, RotateCw } from "lucide-react";

export default function FlashcardView({
  vocab,
  currentIndex,
  isFlipped,
  onFlip,
  onPrev,
  onNext,
  mode,
  score,
  streak,
  totalCards,
  activeDeck,
}) {
  const current = vocab[currentIndex];
  if (!current) return null;

  const frontText = mode === "japanese" ? current.japanese : current.english;
  const frontSub = mode === "japanese" ? current.romaji : "";
  const backText = mode === "japanese" ? current.english : current.japanese;
  const backSub = mode === "japanese" ? "" : current.romaji;

  const progress = totalCards > 0 ? ((currentIndex + 1) / totalCards) * 100 : 0;

  return (
    <div className="flex-1 md:ml-[260px] flex flex-col h-screen overflow-hidden relative">
      {/* Title */}
      <div className="text-center pt-4 pb-1 px-4 bg-transparent">
        <p className="font-heading text-sm md:text-base text-[#d4c9a8] tracking-wide">
          🌠 Minna no Nihongo · Night Sky Learning
        </p>
      </div>

      {/* Stats Bar - transparent */}
      <div className="px-6 py-2 bg-transparent">
        <div className="flex items-center justify-center gap-8 text-white/80 text-sm font-semibold mb-3">
          <span>
            Score: <span className="text-amber-400">{score}</span>
          </span>
          <span>
            Card <span className="text-violet-400">{currentIndex + 1}</span>/
            {totalCards}
          </span>
          <span>
            Streak: <span className="text-emerald-400">{streak}</span> 🔥
          </span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden max-w-lg mx-auto">
          <div
            className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Flashcard Area - transparent background */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-4 bg-transparent overflow-hidden">
        {/* Card */}
        <div
          className="flashcard-perspective cursor-pointer w-full max-w-[480px] h-[340px] md:h-[380px]"
          onClick={onFlip}
        >
          <div
            className={`flashcard-inner w-full h-full relative ${isFlipped ? "flipped" : ""}`}
          >
            {/* Front */}
            <div
              className="flashcard-face w-full h-full rounded-2xl flex flex-col items-center justify-center p-8 shadow-2xl border border-white/20"
              style={{
                background:
                  activeDeck === "n5"
                    ? "linear-gradient(135deg, rgba(86,171,47,0.95), rgba(168,230,207,0.95), rgba(79,172,254,0.95))"
                    : "linear-gradient(135deg, rgba(86,171,47,0.95), rgba(168,230,207,0.95), rgba(79,172,254,0.95))",
              }}
            >
              <div className="font-heading text-4xl md:text-5xl font-bold text-gray-900 text-center leading-tight mb-4">
                {frontText}
              </div>
              {frontSub && (
                <div className="font-body text-base text-gray-700/80">
                  {frontSub}
                </div>
              )}
              <div className="mt-4 text-xs text-gray-600/70 font-body">
                Tap to flip ✨
              </div>
            </div>

            {/* Back */}
            <div
              className="flashcard-face flashcard-back w-full h-full rounded-2xl flex flex-col items-center justify-center p-8 shadow-2xl border border-white/20"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,154,158,0.95), rgba(254,207,239,0.95), rgba(254,207,239,0.95))",
              }}
            >
              <div className="font-heading text-4xl md:text-5xl font-bold text-gray-900 text-center leading-tight mb-4">
                {backText}
              </div>
              {backSub && (
                <div className="font-body text-base text-gray-700/80">
                  {backSub}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Nav Buttons */}
        <div className="flex items-center gap-3 mt-8">
          <button
            onClick={onPrev}
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/35 hover:-translate-y-0.5 transition-all duration-200"
          >
            <ChevronLeft size={16} /> Previous
          </button>
          <button
            onClick={onFlip}
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/25 hover:shadow-xl hover:shadow-amber-500/35 hover:-translate-y-0.5 transition-all duration-200"
          >
            <RotateCw size={16} /> Flip
          </button>
          <button
            onClick={onNext}
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/35 hover:-translate-y-0.5 transition-all duration-200"
          >
            Next <ChevronRight size={16} />
          </button>
        </div>

        <p className="mt-4 text-white/30 text-xs font-body">
          Card {currentIndex + 1} of {totalCards} ·{" "}
          {mode === "japanese" ? "JP → EN" : "EN → JP"}
        </p>
      </div>

      {/* Footer - transparent */}
      {/* Developer credit — bottom right */}
      <div className="absolute bottom-3 right-4 bg-transparent">
        <p className="text-[#a69772]/40 text-[10px] font-body tracking-wide">
          Developed by OF-IT-KU-1036
        </p>
      </div>
    </div>
  );
}
