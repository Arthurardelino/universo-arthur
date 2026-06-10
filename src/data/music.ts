import type { MusicTrack, Artist, Playlist } from "@/types";

export const currentTrack: MusicTrack = {
  id: "t1",
  title: "Blinding Lights",
  artist: "The Weeknd",
  album: "After Hours",
  coverUrl: "/images/music/after-hours.jpg",
  duration: 200,
  isPlaying: true,
};

export const favoriteArtists: Artist[] = [
  { id: "a1", name: "The Weeknd", imageUrl: "/images/music/weeknd.jpg", genres: ["Pop", "R&B"] },
  { id: "a2", name: "Arctic Monkeys", imageUrl: "/images/music/arctic.jpg", genres: ["Indie Rock", "Alternative"] },
  { id: "a3", name: "Daft Punk", imageUrl: "/images/music/daftpunk.jpg", genres: ["Electronic", "House"] },
  { id: "a4", name: "Tame Impala", imageUrl: "/images/music/tameimpala.jpg", genres: ["Psychedelic", "Indie"] },
  { id: "a5", name: "Mac Miller", imageUrl: "/images/music/macmiller.jpg", genres: ["Hip Hop", "Rap"] },
  { id: "a6", name: "Frank Ocean", imageUrl: "/images/music/frankocean.jpg", genres: ["R&B", "Alternative"] },
];

export const favoritePlaylists: Playlist[] = [
  { id: "p1", name: "Coding Flow", coverUrl: "/images/music/coding.jpg", trackCount: 87, description: "Foco total para programar" },
  { id: "p2", name: "Night Drive", coverUrl: "/images/music/nightdrive.jpg", trackCount: 52, description: "Músicas para dirigir à noite" },
  { id: "p3", name: "Chill Vibes", coverUrl: "/images/music/chill.jpg", trackCount: 134, description: "Para relaxar e desacelerar" },
  { id: "p4", name: "Workout Mix", coverUrl: "/images/music/workout.jpg", trackCount: 45, description: "Energia para treinar" },
];

export const recentTracks: MusicTrack[] = [
  { id: "t1", title: "Blinding Lights", artist: "The Weeknd", album: "After Hours", coverUrl: "/images/music/after-hours.jpg", duration: 200 },
  { id: "t2", title: "Do I Wanna Know?", artist: "Arctic Monkeys", album: "AM", coverUrl: "/images/music/am.jpg", duration: 272 },
  { id: "t3", title: "Get Lucky", artist: "Daft Punk", album: "Random Access Memories", coverUrl: "/images/music/ram.jpg", duration: 369 },
  { id: "t4", title: "Let It Happen", artist: "Tame Impala", album: "Currents", coverUrl: "/images/music/currents.jpg", duration: 467 },
  { id: "t5", title: "Self Care", artist: "Mac Miller", album: "Swimming", coverUrl: "/images/music/swimming.jpg", duration: 345 },
];
