import type { Game } from "@/types";
import { games, gameStats } from "@/data/games";

// TODO: Integrar com Steam API
// Steam API Key: https://steamcommunity.com/dev/apikey
// Endpoints:
// - GetOwnedGames: https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/
// - GetRecentlyPlayedGames: https://api.steampowered.com/IPlayerService/GetRecentlyPlayedGames/v1/
// - GetPlayerAchievements: https://api.steampowered.com/ISteamUserStats/GetPlayerAchievements/v1/

export async function getOwnedGames(): Promise<Game[]> {
  return games;
}

export async function getRecentGames(): Promise<Game[]> {
  return games.slice(0, 4);
}

export async function getFavoriteGames(): Promise<Game[]> {
  return games.filter((g) => g.favorite);
}

export async function getGameStats() {
  return gameStats;
}
