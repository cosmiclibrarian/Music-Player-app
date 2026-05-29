export type Song = {
  id: number;
  title: string;
  artist: string;
  url: string;
  duration: string;
};

export type Playlist = {
  id: number;
  name: string;
  songs: Song[];
};