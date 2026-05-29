import { Link, useLocation } from "react-router-dom";

export const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <Link to="/" className="brand-link">
        🎵 Music Player
      </Link>

      <div>
        <Link
          to="/"
          className={location.pathname === "/" ? "active" : ""}
        >
          All Songs
        </Link>

        <Link
          to="/playlists"
          className={
            location.pathname === "/playlists" ? "active" : ""
          }
        >
          Playlists
        </Link>
      </div>
    </nav>
  );
};