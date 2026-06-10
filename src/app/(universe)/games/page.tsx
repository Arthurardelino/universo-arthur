"use client";

import { motion } from "motion/react";
import { games, gameStats } from "@/data/games";
import { PageHeader } from "@/components/shared/PageHeader";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";
import { Gamepad2, Clock, Trophy, Star } from "lucide-react";

function StatCard({ icon: Icon, label, value, color }: { icon: React.ComponentType<{ className?: string }>; label: string; value: number; color: string }) {
  const animated = useAnimatedCounter(value);
  return (
    <div className="glass rounded-xl p-5">
      <div className="flex items-center gap-2 mb-2">
        <span style={{ color }}><Icon className="w-4 h-4" /></span>
        <span className="text-xs text-text-muted">{label}</span>
      </div>
      <p className="text-2xl font-bold text-text-primary">{animated.toLocaleString("pt-BR")}</p>
    </div>
  );
}

export default function GamesPage() {
  const favoriteGames = games.filter((g) => g.favorite);
  const recentGames = [...games].sort((a, b) => (b.lastPlayed || "").localeCompare(a.lastPlayed || "")).slice(0, 4);

  return (
    <div>
      <PageHeader title="Games" description="Meus jogos, conquistas e horas de diversão." accentColor="#ef4444" />

      {/* Stats */}
      <AnimatedSection className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
        <StatCard icon={Gamepad2} label="Total de Jogos" value={gameStats.totalGames} color="#ef4444" />
        <StatCard icon={Clock} label="Horas Jogadas" value={gameStats.totalHoursPlayed} color="#6366f1" />
        <StatCard icon={Trophy} label="Conquistas" value={gameStats.completedAchievements} color="#f59e0b" />
        <StatCard icon={Star} label="Favoritos" value={favoriteGames.length} color="#22c55e" />
      </AnimatedSection>

      {/* Favorite Games */}
      <AnimatedSection>
        <h2 className="text-xl font-bold font-[family-name:var(--font-display)] text-text-primary mb-4 flex items-center gap-2">
          <Star className="w-5 h-5 text-warning" />
          Jogos Favoritos
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {favoriteGames.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="group glass glass-hover rounded-2xl overflow-hidden"
            >
              {/* Cover placeholder */}
              <div className="aspect-[3/4] bg-gradient-to-br from-red-500/20 to-orange-500/10 flex items-center justify-center">
                <Gamepad2 className="w-10 h-10 text-text-muted/30" />
              </div>
              <div className="p-4">
                <h3 className="text-sm font-semibold text-text-primary mb-1 truncate">{game.name}</h3>
                <div className="flex items-center justify-between text-xs text-text-muted">
                  <span>{game.hoursPlayed}h jogadas</span>
                  {game.achievements && (
                    <span className="flex items-center gap-1">
                      <Trophy className="w-3 h-3" />
                      {game.achievements.completed}/{game.achievements.total}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      {/* Recent Games */}
      <AnimatedSection>
        <h2 className="text-xl font-bold font-[family-name:var(--font-display)] text-text-primary mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-info" />
          Jogados Recentemente
        </h2>
        <div className="space-y-2">
          {recentGames.map((game) => (
            <div key={game.id} className="glass rounded-xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-red-500/20 to-purple-500/10 flex items-center justify-center shrink-0">
                <Gamepad2 className="w-5 h-5 text-text-muted/40" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-text-primary truncate">{game.name}</h4>
                <p className="text-xs text-text-muted">{game.hoursPlayed} horas jogadas</p>
              </div>
              <span className="text-xs text-text-muted shrink-0">
                {game.lastPlayed ? new Date(game.lastPlayed).toLocaleDateString("pt-BR") : "—"}
              </span>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* Future integration notice */}
      <AnimatedSection className="mt-10">
        <div className="glass rounded-xl p-5 border-dashed border-border">
          <p className="text-sm text-text-muted text-center">
            🎮 Integração com <span className="text-text-secondary font-medium">Steam API</span> em breve — dados em tempo real serão carregados automaticamente.
          </p>
        </div>
      </AnimatedSection>
    </div>
  );
}
