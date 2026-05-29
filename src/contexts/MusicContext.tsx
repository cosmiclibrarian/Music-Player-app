import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import type { Song, Playlist } from "../types";

type MusicContextType = {
  allSongs: Song[];
  currentTrack: Song;
  currentTrackIndex: number;
  currentTime: number;
  duration: number;
  isPlaying: boolean;
  volume: number;

  setCurrentTime: (t: number) => void;
  setDuration: (d: number) => void;
  setVolume: (v: number) => void;

  handlePlaySong: (song: Song, index: number) => void;
  nextTrack: () => void;
  prevTrack: () => void;

  play: () => void;
  pause: () => void;

  formatTime: (t: number) => string;

  playlists: Playlist[];
  createPlaylist: (name: string) => void;
  deletePlaylist: (id: number) => void;
  addSongToPlaylist: (playlistId: number, song: Song) => void;
};

export const MusicContext = createContext<MusicContextType | null>(null);

const songs: Song[] = [
  {
    id: 1,
    title: "Keep You Away",
    artist: "Ibrahim",
    url: "/songs/Keep You Away.wav",
    duration: "4:32",
  },
  {
    id: 2,
    title: "Breaching",
    artist: "Ibrahim",
    url: "/songs/Breaching.wav",
    duration: "3:45",
  },
  {
    id: 3,
    title: "Forgotten Memories",
    artist: "Ibrahim",
    url: "/songs/Forgotten Memories.wav",
    duration: "3:12",
  },
  {
    id: 4,
    title: "Nothing You Really Want",
    artist: "Ibrahim",
    url: "/songs/nothing you really want.wav",
    duration: "2:58",
  },
  {
    id: 5,
    title: "Glacier Blue",
    artist: "Ibrahim",
    url: "/songs/Glacier Blue.wav",
    duration: "3:28",
  },
  {
    id: 6,
    title: "In Love",
    artist: "Ibrahim",
    url: "/songs/In Love.wav",
    duration: "3:15",
  },
  {
    id: 7,
    title: "Lemon Balm",
    artist: "Ibrahim",
    url: "/songs/Lemon Balm.wav",
    duration: "3:42",
  },
  {
    id: 8,
    title: "Momentary Bliss",
    artist: "Ibrahim",
    url: "/songs/Momentary Bliss.wav",
    duration: "3:45",
  },
];

export const MusicProvider = ({ children }: { children: ReactNode }) => {
  const [allSongs] = useState<Song[]>(songs);
  const [currentTrack, setCurrentTrack] = useState<Song>(songs[0]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(1);
  const [playlists, setPlaylists] = useState<Playlist[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("musicPlayerPlaylists");
    if (saved) setPlaylists(JSON.parse(saved));
  }, []);

  useEffect(() => {
    if (playlists.length > 0) {
      localStorage.setItem(
        "musicPlayerPlaylists",
        JSON.stringify(playlists)
      );
    } else {
      localStorage.removeItem("musicPlayerPlaylists");
    }
  }, [playlists]);

  const handlePlaySong = (song: Song, index: number) => {
    setCurrentTrack(song);
    setCurrentTrackIndex(index);
    setIsPlaying(false);
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => {
      const next = (prev + 1) % allSongs.length;
      setCurrentTrack(allSongs[next]);
      return next;
    });
    setIsPlaying(false);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => {
      const next = prev === 0 ? allSongs.length - 1 : prev - 1;
      setCurrentTrack(allSongs[next]);
      return next;
    });
  };

  const formatTime = (time: number) => {
    if (!time || isNaN(time)) return "0:00";
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);
    return `${min}:${sec.toString().padStart(2, "0")}`;
  };

  const createPlaylist = (name: string) => {
    const newPlaylist: Playlist = {
      id: Date.now(),
      name,
      songs: [],
    };
    setPlaylists((prev) => [...prev, newPlaylist]);
  };

  const deletePlaylist = (id: number) => {
    setPlaylists((prev) => prev.filter((p) => p.id !== id));
  };

  const addSongToPlaylist = (playlistId: number, song: Song) => {
    setPlaylists((prev) =>
      prev.map((p) =>
        p.id === playlistId
          ? { ...p, songs: [...p.songs, song] }
          : p
      )
    );
  };

  const play = () => setIsPlaying(true);
  const pause = () => setIsPlaying(false);

  return (
    <MusicContext.Provider
      value={{
        allSongs,
        currentTrack,
        currentTrackIndex,
        currentTime,
        duration,
        isPlaying,
        volume,

        setCurrentTime,
        setDuration,
        setVolume,

        handlePlaySong,
        nextTrack,
        prevTrack,
        play,
        pause,

        formatTime,

        playlists,
        createPlaylist,
        deletePlaylist,
        addSongToPlaylist,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error("useMusic must be used within MusicProvider");
  return ctx;
};