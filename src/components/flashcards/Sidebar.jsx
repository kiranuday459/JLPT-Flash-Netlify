import React, { useState } from "react";
import {
  Volume2,
  VolumeX,
  Shuffle,
  RotateCcw,
  Library,
  ChevronDown,
  Menu,
  X,
  Zap,
} from "lucide-react";

export default function Sidebar({
  activeDeck,
  setActiveDeck,
  mode,
  setMode,
  isMuted,
  toggleMute,
  lessonOptions,
  selectedLesson,
  setSelectedLesson,
  onShuffle,
  onReset,
  onPracticeAll,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarContent = (
    <>
      {/* Mobile close */}
      <button
        onClick={() => setMobileOpen(false)}
        className="md:hidden absolute top-4 right-4 text-white/50 hover:text-white"
      >
        <X size={18} />
      </button>

      {/* Logo */}
      <div className="px-5 pt-6 pb-4 border-b border-white/8 text-center">
        <div className="flex items-center justify-center gap-2">
          <Zap size={20} className="text-amber-400" fill="currentColor" />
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
          Deck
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

      {/* Study Mode */}
      <div className="px-5 pt-4">
        <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.1em] mb-2">
          Study Mode
        </p>
        <div className="flex bg-white/5 rounded-xl p-1 border border-white/8">
          <button
            onClick={() => setMode("japanese")}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
              mode === "japanese"
                ? "bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-md shadow-violet-500/25"
                : "text-white/50 hover:text-white/80"
            }`}
          >
            JP → EN
          </button>
          <button
            onClick={() => setMode("english")}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
              mode === "english"
                ? "bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-md shadow-violet-500/25"
                : "text-white/50 hover:text-white/80"
            }`}
          >
            EN → JP
          </button>
        </div>
      </div>

      {/* Audio */}
      <div className="px-5 pt-4">
        <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.1em] mb-2">
          Audio
        </p>
        <button
          onClick={toggleMute}
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
            isMuted
              ? "bg-white/5 text-white/40 border border-white/10"
              : "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md shadow-pink-500/25"
          }`}
        >
          {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          {isMuted ? "Muted" : "Auto Audio On"}
        </button>
      </div>

      {/* Lesson Select */}
      <div className="px-5 pt-4">
        <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.1em] mb-2">
          Lesson
        </p>
        <div className="relative">
          <select
            value={selectedLesson}
            onChange={(e) => setSelectedLesson(e.target.value)}
            className="w-full bg-white/5 border border-white/10 text-white/90 py-2.5 px-3 pr-8 rounded-xl text-sm font-semibold appearance-none cursor-pointer focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20 transition-all"
          >
            {lessonOptions.map((opt) => (
              <option
                key={opt.value}
                value={opt.value}
                className="bg-[#0f1535] text-white"
              >
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="px-5 pt-5 mt-auto pb-6 flex flex-col gap-2">
        <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.1em] mb-1">
          Actions
        </p>
        <button
          onClick={onShuffle}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md shadow-indigo-500/25 hover:shadow-lg hover:shadow-indigo-500/35 hover:-translate-y-0.5 transition-all duration-200"
        >
          <Shuffle size={13} /> Shuffle Cards
        </button>
        <button
          onClick={onReset}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white/90 hover:-translate-y-0.5 transition-all duration-200"
        >
          <RotateCcw size={13} /> Reset Progress
        </button>
        <button
          onClick={onPracticeAll}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/25 hover:shadow-lg hover:shadow-emerald-500/35 hover:-translate-y-0.5 transition-all duration-200"
        >
          <Library size={13} /> Practice All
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
        <Menu size={20} />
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
