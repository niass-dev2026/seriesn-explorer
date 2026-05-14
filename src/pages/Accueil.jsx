import { useState, useContext } from "react";
import series from "../data/series.json";
import SerieCard from "../components/SerieCard";
import { ThemeContext } from "../context/ThemeContext";

function Accueil() {
  const { darkMode } = useContext(ThemeContext);

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [chaine, setChaine] = useState("");

  const genres = [...new Set(series.flatMap((s) => s.genre))];
  const chaines = [...new Set(series.map((s) => s.chaine))];

  const filteredSeries = series.filter((serie) => {
    const matchSearch = serie.titre
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchGenre =
      genre === "" || serie.genre.includes(genre);

    const matchChaine =
      chaine === "" || serie.chaine === chaine;

    return matchSearch && matchGenre && matchChaine;
  });

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: darkMode ? "#141414" : "#f5f5f5",
        color: darkMode ? "white" : "black",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>
        🎬 Séries sénégalaises
      </h1>

      {/* FILTRES */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Rechercher..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            marginRight: "10px",
          }}
        />

        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          style={{ padding: "10px", marginRight: "10px" }}
        >
          <option value="">Genres</option>
          {genres.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>

        <select
          value={chaine}
          onChange={(e) => setChaine(e.target.value)}
          style={{ padding: "10px" }}
        >
          <option value="">Chaînes</option>
          {chaines.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      <p>{filteredSeries.length} séries trouvées</p>

      {/* GRID NETFLIX */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredSeries.map((serie) => (
          <SerieCard key={serie.id} serie={serie} />
        ))}
      </div>
    </div>
  );
}

export default Accueil;