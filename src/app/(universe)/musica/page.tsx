"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { currentTrack, favoriteArtists, favoritePlaylists, recentTracks } from "@/data/music";
import { PageHeader } from "@/components/shared/PageHeader";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Play, Pause, SkipBack, SkipForward, Music, Headphones, ListMusic, User } from "lucide-react";

function MiniPlayer() {
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(35);

  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 0.5));
    }, 1000);
    return () => clearInterval(interval);
  }, [playing]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const currentSeconds = (progress / 100) * currentTrack.duration;

  return (
    <div className="glass rounded-2xl p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5" />

      <div className="relative flex flex-col sm:flex-row items-center gap-6">
        {/* Album art placeholder */}
        <div className="w-28 h-28 sm:w-24 sm:h-24 rounded-xl bg-gradient-to-br from-green-500/30 to-emerald-600/20 flex items-center justify-center shrink-0 shadow-lg">
          <Music className="w-10 h-10 text-green-400/60" />
        </div>

        <div className="flex-1 min-w-0 text-center sm:text-left">
          <p className="text-xs text-green-400 font-medium mb-1 flex items-center gap-1.5 justify-center sm:justify-start">
            {playing && <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />}
            {playing ? "Tocando agora" : "Pausado"}
          </p>
          <h3 className="text-lg font-bold text-text-primary truncate">{currentTrack.title}</h3>
          <p className="text-sm text-text-secondary">{currentTrack.artist} — {currentTrack.album}</p>

          {/* Progress bar */}
          <div className="mt-4">
            <div className="h-1 rounded-full bg-border overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-green-400"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between mt-1.5 text-xs text-text-muted">
              <span>{formatTime(currentSeconds)}</span>
              <span>{formatTime(currentTrack.duration)}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center sm:justify-start gap-4 mt-3">
            <button className="p-2 rounded-full hover:bg-surface-hover transition-colors">
              <SkipBack className="w-4 h-4 text-text-secondary" />
            </button>
            <button
              onClick={() => setPlaying(!playing)}
              className="p-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors"
            >
              {playing ? <Pause className="w-5 h-5 text-black" /> : <Play className="w-5 h-5 text-black ml-0.5" />}
            </button>
            <button className="p-2 rounded-full hover:bg-surface-hover transition-colors">
              <SkipForward className="w-4 h-4 text-text-secondary" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MusicaPage() {
  return (
    <div>
      <PageHeader title="Música" description="O que estou ouvindo e meus artistas favoritos." accentColor="#1db954" />

      {/* Mini Player */}
      <AnimatedSection className="mb-10">
        <MiniPlayer />
      </AnimatedSection>

      {/* Favorite Artists */}
      <AnimatedSection className="mb-10">
        <h2 className="text-xl font-bold font-[family-name:var(--font-display)] text-text-primary mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-green-400" />
          Artistas Favoritos
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {favoriteArtists.map((artist, index) => (
            <motion.div
              key={artist.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.06 }}
              className="group text-center"
            >
              <div className="w-full aspect-square rounded-full bg-gradient-to-br from-green-500/20 to-purple-500/10 flex items-center justify-center mb-3 group-hover:shadow-lg group-hover:shadow-green-500/10 transition-shadow mx-auto max-w-[120px]">
                <Headphones className="w-8 h-8 text-text-muted/30" />
              </div>
              <h4 className="text-sm font-semibold text-text-primary truncate">{artist.name}</h4>
              <p className="text-xs text-text-muted truncate">{artist.genres.join(", ")}</p>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      {/* Playlists */}
      <AnimatedSection className="mb-10">
        <h2 className="text-xl font-bold font-[family-name:var(--font-display)] text-text-primary mb-4 flex items-center gap-2">
          <ListMusic className="w-5 h-5 text-green-400" />
          Playlists Favoritas
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {favoritePlaylists.map((playlist) => (
            <div key={playlist.id} className="glass glass-hover rounded-xl p-4 flex items-center gap-4 transition-all">
              <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-green-500/20 to-blue-500/10 flex items-center justify-center shrink-0">
                <ListMusic className="w-6 h-6 text-text-muted/40" />
              </div>
              <div className="min-w-0">
                <h4 className="text-sm font-semibold text-text-primary truncate">{playlist.name}</h4>
                <p className="text-xs text-text-muted">{playlist.trackCount} músicas • {playlist.description}</p>
              </div>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* Recent tracks */}
      <AnimatedSection>
        <h2 className="text-xl font-bold font-[family-name:var(--font-display)] text-text-primary mb-4 flex items-center gap-2">
          <Music className="w-5 h-5 text-green-400" />
          Ouvidas Recentemente
        </h2>
        <div className="space-y-1.5">
          {recentTracks.map((track, i) => (
            <div key={track.id} className="glass rounded-xl px-4 py-3 flex items-center gap-4">
              <span className="text-xs text-text-muted w-5">{i + 1}</span>
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500/15 to-purple-500/10 flex items-center justify-center shrink-0">
                <Music className="w-4 h-4 text-text-muted/40" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-text-primary truncate">{track.title}</h4>
                <p className="text-xs text-text-muted truncate">{track.artist} — {track.album}</p>
              </div>
              <span className="text-xs text-text-muted shrink-0">
                {Math.floor(track.duration / 60)}:{(track.duration % 60).toString().padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* Future integration */}
      <AnimatedSection className="mt-10">
        <div className="glass rounded-xl p-5 border-dashed border-border">
          <p className="text-sm text-text-muted text-center">
            🎵 Integração com <span className="text-green-400 font-medium">Spotify API</span> em breve — música em tempo real.
          </p>
        </div>
      </AnimatedSection>
    </div>
  );
}
