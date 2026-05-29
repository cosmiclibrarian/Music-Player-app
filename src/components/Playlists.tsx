import { useState } from "react";
import { useMusic } from "../contexts/MusicContext";
import type { Song, Playlist } from "../types";

export const Playlists = () => {
  const [newPlaylistName, setNewPlaylistName] = useState<string>("");
  const [selectedPlaylist, setSelectedPlaylist] =
    useState<Playlist | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showDropdown, setShowDropdown] = useState<boolean>(false);

  const {
    playlists,
    createPlaylist,
    allSongs,
    addSongToPlaylist,
    currentTrackIndex,
    handlePlaySong,
    deletePlaylist,
  } = useMusic();

  const filteredSongs = allSongs.filter((song) => {
    const matches =
      song.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      song.artist
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

    const alreadyInPlaylist =
      selectedPlaylist?.songs.some(
        (s) => s.id === song.id
      ) ?? false;

    return matches && !alreadyInPlaylist;
  });

  const handleCreatePlaylist = () => {
    if (newPlaylistName.trim()) {
      createPlaylist(newPlaylistName.trim());
      setNewPlaylistName("");
    }
  };

  const handleAddSong = (song: Song) => {
    if (!selectedPlaylist) return;

    addSongToPlaylist(selectedPlaylist.id, song);
    setSearchQuery("");
    setShowDropdown(false);
  };

  const handlePlayFromPlaylist = (song: Song) => {
    const index = allSongs.findIndex((s) => s.id === song.id);
    handlePlaySong(song, index);
  };

  const deletePlaylistConfirmation = (playlist: Playlist) => {
    if (window.confirm(`Delete "${playlist.name}"?`)) {
      deletePlaylist(playlist.id);
    }
  };

  return (
    <div className="playlists">
      <h2>Playlists</h2>

      <div>
        <input
          value={newPlaylistName}
          onChange={(e) => setNewPlaylistName(e.target.value)}
          placeholder="Playlist name..."
        />

        <button onClick={handleCreatePlaylist}>Create</button>
      </div>

      <div>
        {playlists.map((playlist) => (
          <div key={playlist.id}>
            <h3>{playlist.name}</h3>

            <button
              onClick={() =>
                deletePlaylistConfirmation(playlist)
              }
            >
              Delete
            </button>

            <input
              placeholder="Search songs..."
              value={
                selectedPlaylist?.id === playlist.id
                  ? searchQuery
                  : ""
              }
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSelectedPlaylist(playlist);
                setShowDropdown(true);
              }}
              onFocus={() => {
                setSelectedPlaylist(playlist);
                setShowDropdown(true);
              }}
            />

            {selectedPlaylist?.id === playlist.id &&
              showDropdown && (
                <div>
                  {filteredSongs.map((song) => (
                    <div
                      key={song.id}
                      onClick={() => handleAddSong(song)}
                    >
                      {song.title} - {song.artist}
                    </div>
                  ))}
                </div>
              )}

            <div>
              {playlist.songs.map((song) => (
                <div
                  key={song.id}
                  onClick={() =>
                    handlePlayFromPlaylist(song)
                  }
                  className={
                    currentTrackIndex ===
                    allSongs.findIndex(
                      (s) => s.id === song.id
                    )
                      ? "active"
                      : ""
                  }
                >
                  {song.title}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};