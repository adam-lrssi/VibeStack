import React, { useState, useRef, useEffect } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  ListMusic,
  Music,
  Search,
} from "lucide-react";
import { SONGS } from "../data/songs";

const MusicPlayer = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.5); // Volume par défaut à 50%
  const audioRef = useRef(null);

  const currentSong = SONGS[currentIndex];

  // Gestion du Volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Gestion Lecture / Pause
  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentIndex]);

  const onTimeUpdate = () => {
    const duration = audioRef.current.duration;
    const ct = audioRef.current.currentTime;
    setProgress((ct / duration) * 100);
  };

  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const handleSeek = (e) => {
  const bar = e.currentTarget;
  const clickX = e.nativeEvent.offsetX; // Position X du clic dans la barre
  const width = bar.clientWidth; // Largeur totale de la barre
  const duration = audioRef.current.duration;

  if (duration) {
    const newTime = (clickX / width) * duration;
    audioRef.current.currentTime = newTime;
    setProgress((clickX / width) * 100);
  }
};

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % SONGS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + SONGS.length) % SONGS.length);
  };

  const selectSong = (index) => {
    setCurrentIndex(index);
    setIsPlaying(true);
  };

  return (
    <div className="flex h-screen bg-black text-white font-sans overflow-hidden">
      {/* --- SIDEBAR / PAGE D'ACCUEIL --- */}
      <aside className="w-80 bg-neutral-950 border-r border-white/10 flex flex-col">
        <div className="p-6">
          <div className="flex items-center gap-3 text-green-500 mb-8">
            <div className="bg-green-500 p-2 rounded-lg">
              <Music className="text-black" size={24} />
            </div>
            <h1 className="text-xl font-bold text-white uppercase tracking-tighter">
              VibeStream
            </h1>
          </div>

          <div className="relative mb-6">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              size={18}
            />
            <input
              type="text"
              placeholder="Rechercher..."
              className="w-full bg-neutral-900 py-2 pl-10 pr-4 rounded-md text-sm focus:outline-none border border-transparent focus:border-green-500/50 transition-all"
            />
          </div>

          <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">
            Ma Bibliothèque
          </h2>
          <div className="space-y-1 overflow-y-auto max-h-[60vh] custom-scrollbar">
            {SONGS.map((song, index) => (
              <button
                key={song.id}
                onClick={() => selectSong(index)}
                className={`w-full flex items-center gap-3 p-2 rounded-md transition-all group ${
                  currentIndex === index
                    ? "bg-green-500/10"
                    : "hover:bg-white/5"
                }`}
              >
                <img
                  src={song.cover}
                  alt=""
                  className="w-10 h-10 rounded object-cover"
                />
                <div className="text-left overflow-hidden">
                  <p
                    className={`text-sm font-semibold truncate ${currentIndex === index ? "text-green-500" : "text-white"}`}
                  >
                    {song.title}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {song.artist}
                  </p>
                </div>
                {currentIndex === index && isPlaying && (
                  <div className="ml-auto flex gap-0.5 items-end h-3">
                    <div className="w-1 bg-green-500 animate-[bounce_1s_infinite_0.1s]"></div>
                    <div className="w-1 bg-green-500 animate-[bounce_1s_infinite_0.3s]"></div>
                    <div className="w-1 bg-green-500 animate-[bounce_1s_infinite_0.5s]"></div>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* --- ZONE PRINCIPALE --- */}
      <main
        className={`flex-1 relative bg-gradient-to-b ${currentSong.color} via-black to-black transition-colors duration-700 flex flex-col items-center justify-center`}
      >
        <audio
          ref={audioRef}
          src={currentSong.src}
          onTimeUpdate={onTimeUpdate}
          onEnded={handleNext}
        />

        {/* Vue focalisée */}
        <div className="flex flex-col items-center max-w-lg w-full px-8">
          <img
            src={currentSong.cover}
            alt={currentSong.title}
            className={`w-72 h-72 object-cover rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-1000 ${isPlaying ? "scale-105 shadow-green-500/20" : "scale-95 opacity-50"}`}
          />
          <div className="text-center mt-10">
            <h2 className="text-4xl font-black mb-2 tracking-tight">
              {currentSong.title}
            </h2>
            <p className="text-xl text-white/60">{currentSong.artist}</p>
          </div>
        </div>
      </main>

      {/* --- BARRE DE CONTRÔLE (BAS) --- */}
      <footer className="fixed bottom-0 w-full bg-black/80 backdrop-blur-md border-t border-white/5 p-4 flex items-center justify-between px-10">
        {/* Info Song */}
        <div className="flex items-center gap-4 w-1/3">
          <img
            src={currentSong.cover}
            className="w-14 h-14 rounded-md shadow-lg"
            alt=""
          />
          <div>
            <h4 className="font-bold text-sm">{currentSong.title}</h4>
            <p className="text-xs text-gray-400">{currentSong.artist}</p>
          </div>
        </div>

        {/* Player Controls */}
        <div className="flex flex-col items-center gap-2 w-1/3">
          <div className="flex items-center gap-8">
            <button
              onClick={handlePrev}
              className="text-gray-400 hover:text-white transition"
            >
              <SkipBack fill="currentColor" size={24} />
            </button>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="bg-white text-black p-3 rounded-full hover:scale-105 transition active:scale-95"
            >
              {isPlaying ? (
                <Pause fill="black" size={28} />
              ) : (
                <Play fill="black" size={28} className="ml-1" />
              )}
            </button>
            <button
              onClick={handleNext}
              className="text-gray-400 hover:text-white transition"
            >
              <SkipForward fill="currentColor" size={24} />
            </button>
          </div>

          <div className="flex items-center gap-3 w-full max-w-md">
  <span className="text-[10px] text-gray-500 w-8">
    {audioRef.current ? formatTime(audioRef.current.currentTime) : "0:00"}
  </span>

  {/* Conteneur de la barre (Cliquable) */}
  <div 
    onClick={handleSeek}
    className="h-3 flex items-center flex-1 cursor-pointer group"
  >
    <div className="h-1 w-full bg-white/10 rounded-full relative">
      {/* Barre de progression remplie */}
      <div 
        className="h-full bg-green-500 rounded-full relative" 
        style={{ width: `${progress}%` }}
      >
        {/* Le petit cercle (handle) qui n'apparaît qu'au survol */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </div>
  </div>

  <span className="text-[10px] text-gray-500 w-8">
    {audioRef.current ? formatTime(audioRef.current.duration) : "0:00"}
  </span>
</div>
        </div>

        {/* Volume Control */}
        <div className="flex items-center justify-end gap-3 w-1/3">
          <Volume2 size={20} className="text-gray-400" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-24 h-1 bg-white/10 rounded-full accent-green-500 cursor-pointer"
          />
        </div>
      </footer>
    </div>
  );
};

export default MusicPlayer;
