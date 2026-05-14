import { useState, useEffect } from "react";
import { FavorisContext } from "./FavorisContext";

function FavorisProvider({ children }) {
  const [favoris, setFavoris] = useState(() => {
    const savedFavoris =
      localStorage.getItem("favoris");

    return savedFavoris
      ? JSON.parse(savedFavoris)
      : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "favoris",
      JSON.stringify(favoris)
    );
  }, [favoris]);

  const ajouterFavori = (serie) => {
    const existe = favoris.find(
      (s) => s.id === serie.id
    );

    if (!existe) {
      setFavoris([...favoris, serie]);
    }
  };

  const retirerFavori = (id) => {
    setFavoris(
      favoris.filter((serie) => serie.id !== id)
    );
  };

  return (
    <FavorisContext.Provider
      value={{
        favoris,
        ajouterFavori,
        retirerFavori,
      }}
    >
      {children}
    </FavorisContext.Provider>
  );
}

export default FavorisProvider;