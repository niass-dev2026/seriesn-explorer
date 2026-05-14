import { useContext } from "react";
import { FavorisContext } from "../context/FavorisContext";
import { Link } from "react-router-dom";

function Favoris() {
  const { favoris, retirerFavori } = useContext(FavorisContext);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Mes séries favorites</h1>

      {favoris.length === 0 ? (
        <div>
          <p>Aucune série en favori pour le moment ❤️</p>
          <Link to="/">Découvrir des séries</Link>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
            marginTop: "20px",
          }}
        >
          {favoris.map((serie) => (
            <div
              key={serie.id}
              style={{
                width: "220px",
                backgroundColor: "#fff",
                borderRadius: "10px",
                overflow: "hidden",
                boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
              }}
            >
              <img
                src={serie.image}
                alt={serie.titre}
                style={{
                  width: "100%",
                  height: "300px",
                  objectFit: "cover",
                }}
              />

              <div style={{ padding: "10px" }}>
                <h3>{serie.titre}</h3>

                <p>⭐ {serie.note}</p>

                <Link to={`/serie/${serie.id}`}>
                  Voir détails
                </Link>

                <br />

                <button
                  onClick={() => retirerFavori(serie.id)}
                  style={{
                    marginTop: "10px",
                    padding: "8px 12px",
                    backgroundColor: "red",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  Retirer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favoris;