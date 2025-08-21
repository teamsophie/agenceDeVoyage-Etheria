import { Routes, Route, useNavigate } from "react-router-dom";
import { useState } from "react";

import Accueil from "../pages/Acceuil";
import Header from "../composants/Header";
import ListeLogements from "../composants/ListeLogements";
import ListeVols from "../composants/ListeVols";

function App() {
  const navigate = useNavigate();

  // pagination
  const [pageLogs, setPageLogs] = useState(1);
  const [pageVols, setPageVols] = useState(1);

  // helpers
  const fmtPrix = (n: number) =>
    new Intl.NumberFormat("fr-CA", {
      style: "currency",
      currency: "CAD",
    }).format(n);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Accueil />} />

          {/* Logements */}
          <Route
            path="/logements"
            element={
              <ListeLogements
                pageLogs={pageLogs}
                goPageLogs={setPageLogs}
                fmtPrix={fmtPrix}
                navigate={navigate}
              />
            }
          />

          {/* Vols */}
          <Route
            path="/vols"
            element={
              <ListeVols
                pageVols={pageVols}
                goPageVols={setPageVols}
                fmtPrix={fmtPrix}
                navigate={navigate}
              />
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
