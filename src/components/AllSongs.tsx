import { useMusic } from "../contexts/MusicContext";

export const AllSongs = () => {
  const { allSongs, handlePlaySong, currentTrackIndex } = useMusic();

  return (
    <div className="all-songs">
      <h2>All Songs ({allSongs.length})</h2>

      <div className="songs-grid">
        {allSongs.map((song, index) => (
          <div
            key={song.id}
            className={`song-card ${
              currentTrackIndex === index ? "active" : ""
            }`}
            onClick={() => handlePlaySong(song, index)}
          >
            <div>
              <h3>{song.title}</h3>
              <p>{song.artist}</p>
              <span>{song.duration}</span>
            </div>

            <div>{currentTrackIndex === index ? "♪" : "▶"}</div>
          </div>
        ))}
      </div>
    </div>
  );
};