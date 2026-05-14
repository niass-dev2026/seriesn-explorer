import { useParams, Link } from "react-router-dom";
import seriesData from "../data/series.json";

function Detail() {
  const { id } = useParams();

  const serie = seriesData.find(
    (s) => s.id === Number(id)
  );

  if (!serie) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Série introuvable</h2>
        <Link to="/">Retour accueil</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/">← Retour</Link>

      <div style={{ display: "flex", gap: "30px", marginTop: "20px" }}>
        <img
          src={serie.image}
          alt={serie.titre}
          style={{ width: "300px", borderRadius: "10px" }}
        />

        <div>
          <h1>{serie.titre}</h1>

          <p><strong>Chaîne :</strong> {serie.chaine}</p>
          <p><strong>Année :</strong> {serie.annee}</p>
          <p><strong>Saisons :</strong> {serie.saisons}</p>
          <p><strong>Genres :</strong> {serie.genre.join(", ")}</p>
          <p><strong>Acteurs :</strong> {serie.acteurs.join(", ")}</p>
          <p><strong>Note :</strong> ⭐ {serie.note}</p>

          <p><strong>Synopsis :</strong></p>
          <p>{serie.synopsis}</p>
        </div>
      </div>
    </div>
  );
}

export default Detail;