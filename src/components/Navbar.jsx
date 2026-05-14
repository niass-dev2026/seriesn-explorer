import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { FavorisContext } from "../context/FavorisContext";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const { favoris } = useContext(FavorisContext);

  const { darkMode, toggleTheme } =
    useContext(ThemeContext);

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        backgroundColor: darkMode ? "#222" : "#111",
      }}
    >
      <h2 style={{ color: "white" }}>
        SerieSN Explorer
      </h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "center",
        }}
      >
        <NavLink
          to="/"
          style={({ isActive }) => ({
            color: isActive ? "orange" : "white",
            textDecoration: "none",
            fontWeight: "bold",
          })}
        >
          Accueil
        </NavLink>

        <NavLink
          to="/favoris"
          style={({ isActive }) => ({
            color: isActive ? "orange" : "white",
            textDecoration: "none",
            fontWeight: "bold",
          })}
        >
          Favoris ({favoris.length})
        </NavLink>

        <button
          onClick={toggleTheme}
          style={{
            padding: "8px 12px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          {darkMode ? "☀️ Clair" : "🌙 Sombre"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;