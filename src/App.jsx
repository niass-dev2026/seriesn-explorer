import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Accueil from "./pages/Accueil";
import Detail from "./pages/Detail";
import Favoris from "./pages/Favoris";


function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/favoris" element={<Favoris />} />

        <Route
          path="/serie/:id"
          element={<Detail />}
        />
      </Routes>
    </>
  );
}

export default App;