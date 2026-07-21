import React, { useEffect } from "react";
import { ChevronLeft, ChevronRight, RotateCw, Volume2, VolumeX, Shuffle, RotateCcw } from "lucide-react";

export default function FlashcardView({
  vocab,
  currentIndex,
  isFlipped,
  onFlip,
  onPrev,
  onNext,
  onShuffle,
  onReset,
  mode,
  setMode,
  isMuted,
  toggleMute,
  studyType,
  score,
  streak,
  totalCards,
  activeDeck,
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        onFlip();
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onFlip]);

  const current = vocab[currentIndex];
  if (!current) {
    return (
      <div className="flex-1 md:ml-[260px] flex flex-col h-screen items-center justify-center p-6 text-center relative select-none">
        <div className="max-w-md p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl text-white">
          <div className="text-5xl mb-4 animate-pulse">🌠</div>
          <h3 className="text-2xl font-bold mb-2">No Lesson Selected</h3>
          <p className="text-white/60 text-sm">
            Please choose a Vocabulary or Kanji lesson from the sidebar to begin your JLPT learning journey!
          </p>
        </div>
        {/* Developer credit — bottom right */}
        <div className="absolute bottom-3 right-4 bg-transparent">
          <p className="text-white text-[10px] font-body tracking-wide">
            Developed by OF-IT-KU-1036
          </p>
        </div>
      </div>
    );
  }

  const frontText = mode === "japanese" ? current.japanese : current.english;
  const frontSub = (mode === "japanese" && studyType !== "kanji") ? current.romaji : "";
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

      {/* Top Right Controls */}
      <div className="absolute top-4 right-4 flex flex-col md:flex-row items-end md:items-center gap-3 z-10">
        {/* Study Mode Toggle */}
        <div className="flex items-center gap-2 bg-white/5 p-1.5 rounded-full backdrop-blur-md border border-white/10 shadow-sm">
          <span className={`text-[9px] font-bold pl-1 transition-colors duration-300 cursor-pointer ${mode === 'japanese' ? 'text-white' : 'text-white/40'}`} onClick={() => setMode('japanese')}>JP</span>
          <button
            onClick={() => setMode(mode === 'japanese' ? 'english' : 'japanese')}
            className={`relative w-7 h-3.5 rounded-full shadow-inner transition-colors duration-300 focus:outline-none ${mode === 'english' ? 'bg-indigo-500/80' : 'bg-black/40'}`}
            aria-label="Toggle Study Mode"
          >
            <div className={`absolute top-[2px] left-[2px] w-2.5 h-2.5 bg-white rounded-full shadow-md transition-transform duration-300 ease-out ${mode === 'english' ? 'translate-x-3.5' : 'translate-x-0'}`} />
          </button>
          <span className={`text-[9px] font-bold pr-1 transition-colors duration-300 cursor-pointer ${mode === 'english' ? 'text-white' : 'text-white/40'}`} onClick={() => setMode('english')}>EN</span>
        </div>

        {/* Audio Toggle */}
        <div className="flex items-center gap-2 bg-white/5 p-1.5 rounded-full backdrop-blur-md border border-white/10 shadow-sm">
          <span className={`text-[9px] font-bold pl-1 transition-colors duration-300 cursor-pointer ${!isMuted ? 'text-white' : 'text-white/40'}`} onClick={toggleMute}>AUDIO</span>
          <button
            onClick={toggleMute}
            className={`relative w-7 h-3.5 rounded-full shadow-inner transition-colors duration-300 focus:outline-none ${!isMuted ? 'bg-pink-500/80' : 'bg-black/40'}`}
            aria-label="Toggle Audio"
          >
            <div className={`absolute top-[2px] left-[2px] w-2.5 h-2.5 bg-white rounded-full shadow-md transition-transform duration-300 ease-out ${!isMuted ? 'translate-x-3.5' : 'translate-x-0'}`} />
          </button>
          <div className="pr-1 cursor-pointer" onClick={toggleMute}>
            {isMuted ? <VolumeX size={15} className="text-white/40 transition-colors duration-300" /> : <Volume2 size={15} className="text-white transition-colors duration-300" />}
          </div>
        </div>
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
              <div className={`font-heading font-bold text-gray-900 text-center leading-tight mb-4 ${studyType === "kanji" ? "text-7xl md:text-8xl" : "text-4xl md:text-5xl"}`}>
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
            {studyType === "kanji" ? (
              <div
                className="flashcard-face flashcard-back w-full h-full rounded-2xl flex flex-col p-6 shadow-2xl border border-blue-400/20 text-white select-none text-left"
                style={{
                  background: "#0c142b",
                }}
              >
                {/* Top part: Kanji and reading */}
                <div className="flex items-center w-full mb-4">
                  {/* Huge Kanji */}
                  <div className="font-heading text-7xl md:text-8xl font-bold text-white leading-none mr-6 flex-shrink-0">
                    {current.japanese}
                  </div>
                  
                  {/* Right side of top part (Meanings) */}
                  <div className="flex flex-col items-start gap-1 flex-shrink-0">
                    <div className="text-[#00e5a3] font-heading text-xl md:text-2xl font-bold">
                      {current.hiragana || current.onyomiJa || current.kunyomiJa || current.romaji?.split("/")[0]?.trim() || ""}
                    </div>
                    <div className="text-white/80 text-base md:text-lg font-semibold capitalize">
                      {current.english}
                    </div>
                  </div>

                  {/* Emoji Container - centers emoji in the remaining space */}
                  <div className="flex-1 flex items-center justify-center">
                    {current.icon && (
                      <div className="text-6xl md:text-7xl select-none filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)] animate-pulse">
                        {current.icon}
                      </div>
                    )}
                  </div>
                </div>


                {/* Solid thin divider */}
                <div className="border-t border-white/10 w-full mb-3" />

                {/* Middle part: Onyomi / Kunyomi */}
                <div className="grid grid-cols-2 gap-4 w-full mb-3 text-left">
                  {/* Onyomi */}
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-[#00e5a3]/80 uppercase tracking-wider mb-1">
                      Onyomi
                    </span>
                    <span className="text-base font-bold text-white">
                      {current.onyomiJa || "-"}
                    </span>
                  </div>

                  {/* Vertical Divider */}
                  <div className="border-l border-white/10 pl-4 flex flex-col">
                    <span className="text-[10px] font-bold text-[#00e5a3]/80 uppercase tracking-wider mb-1">
                      Kunyomi
                    </span>
                    <span className="text-base font-bold text-white">
                      {current.kunyomiJa || "-"}
                    </span>
                  </div>
                </div>

                {/* Dashed divider */}
                <div className="border-t border-dashed border-white/10 w-full mb-3" />

                {/* Bottom part: Examples */}
                <div className="flex-1 flex flex-col items-start w-full text-left overflow-y-auto scrollbar-hide">
                  <span className="text-[10px] font-bold text-[#00e5a3]/80 uppercase tracking-wider mb-2">
                    Examples
                  </span>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs md:text-sm">
                    {current.examples && current.examples.length > 0 ? (
                      current.examples.map((ex, i) => (
                        <React.Fragment key={i}>
                          {i > 0 && <span className="text-[#00e5a3] font-bold mr-1">•</span>}
                          <div className="flex items-center gap-1">
                            <span className="font-bold text-white text-sm md:text-base">{ex.kanji}</span>
                            <span className="text-[#00e5a3] text-xs font-semibold">({ex.kana})</span>
                            <span className="text-white/60 text-[11px] md:text-xs">{ex.english}</span>
                          </div>
                        </React.Fragment>
                      ))
                    ) : (
                      <span className="text-white/40 text-xs italic">No examples available</span>
                    )}
                  </div>
                </div>

              </div>
            ) : (
              <div
                className="flashcard-face flashcard-back w-full h-full rounded-2xl flex flex-col items-center justify-center p-8 shadow-2xl border border-white/20 text-gray-900 select-none"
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
            )}
          </div>
        </div>

        {/* Nav Buttons */}
        <div className="flex items-center justify-center gap-2 md:gap-3 mt-8 w-full">
          <button
            onClick={onShuffle}
            className="flex items-center justify-center p-3 md:px-4 md:py-3 rounded-xl text-sm font-bold bg-white/10 hover:bg-white/20 text-white shadow-lg backdrop-blur-md border border-white/10 hover:-translate-y-0.5 transition-all duration-200"
            title="Shuffle Cards"
          >
            <Shuffle size={20} />
          </button>

          <button
            onClick={onPrev}
            className="flex items-center justify-center gap-2 px-4 md:px-6 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/35 hover:-translate-y-0.5 transition-all duration-200"
          >
            <ChevronLeft size={20} /> <span className="hidden sm:inline">Previous</span>
          </button>
          
          <button
            onClick={onFlip}
            className="flex items-center justify-center gap-2 px-5 md:px-6 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/25 hover:shadow-xl hover:shadow-amber-500/35 hover:-translate-y-0.5 transition-all duration-200"
          >
            <RotateCw size={20} /> <span className="hidden sm:inline">Flip</span>
          </button>
          
          <button
            onClick={onNext}
            className="flex items-center justify-center gap-2 px-4 md:px-6 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/35 hover:-translate-y-0.5 transition-all duration-200"
          >
            <span className="hidden sm:inline">Next</span> <ChevronRight size={20} />
          </button>

          <button
            onClick={onReset}
            className="flex items-center justify-center p-3 md:px-4 md:py-3 rounded-xl text-sm font-bold bg-white/10 hover:bg-white/20 text-white shadow-lg backdrop-blur-md border border-white/10 hover:-translate-y-0.5 transition-all duration-200"
            title="Reset Progress"
          >
            <RotateCcw size={20} />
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
        <p className="text-white text-[10px] font-body tracking-wide">
          Developed by OF-IT-KU-1036
        </p>
      </div>
    </div>
  );
}
