import { useContext } from "react";
import StarRating from "../components/StarRating";
import { Link } from "react-router-dom";
import { FavorisContext } from "../context/FavorisContext";

function SerieCard({ serie }) {
  const { ajouterFavori, retirerFavori, favoris } =
    useContext(FavorisContext);

  const estFavori = favoris.find(
    (f) => f.id === serie.id
  );

  return (
    <div
      style={{
        width: "220px",
        backgroundColor: "white",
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

        <p>
          <strong>Chaîne :</strong> {serie.chaine}
        </p>

        <p>
          <strong>Note :</strong>
        </p>

        <StarRating note={serie.note} />

        <p>
          <strong>Genres :</strong>{" "}
          {serie.genre.join(", ")}
        </p>

        {serie.enCours && (
          <span
            style={{
              backgroundColor: "green",
              color: "white",
              padding: "5px 10px",
              borderRadius: "5px",
              fontSize: "12px",
            }}
          >
            En cours
          </span>
        )}

        {/* Détails */}
        <div style={{ marginTop: "10px" }}>
          <Link to={`/serie/${serie.id}`}>
            Voir détails
          </Link>
        </div>

        {/* FAVORIS */}
        {!estFavori ? (
          <button
            onClick={() => ajouterFavori(serie)}
            style={{
              marginTop: "10px",
              padding: "8px 12px",
              backgroundColor: "orange",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              width: "100%",
            }}
          >
            Ajouter aux favoris
          </button>
        ) : (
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
              width: "100%",
            }}
          >
            Retirer des favoris
          </button>
        )}
      </div>
    </div>
  );
}

export default SerieCard;