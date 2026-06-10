import type { MusicTrack, Artist, Playlist } from "@/types";
import { currentTrack, favoriteArtists, favoritePlaylists, recentTracks } from "@/data/music";

// TODO: Integrar com Spotify API
// Spotify Developer: https://developer.spotify.com/
// Endpoints:
// - Currently Playing: GET /v1/me/player/currently-playing
// - Top Artists: GET /v1/me/top/artists
// - Playlists: GET /v1/me/playlists

export async function getCurrentTrack(): Promise<MusicTrack> {
  return currentTrack;
}

export async function getTopArtists(): Promise<Artist[]> {
  return favoriteArtists;
}

export async function getPlaylists(): Promise<Playlist[]> {
  return favoritePlaylists;
}

export async function getRecentTracks(): Promise<MusicTrack[]> {
  return recentTracks;
}
