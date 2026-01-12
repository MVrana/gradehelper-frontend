import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css"; // Předpokládám prázdný nebo základní CSS

function App() {
  // Simulovaná data (aby bylo na co koukat)
  const [subjects] = useState([
    {
      id: 1,
      name: "Matematika",
      avg: 78,
      color: "warning",
      grades: [
        {
          desc: "Písemka - Geometrie",
          gained: 18,
          max: 20,
          pct: 90,
          color: "success",
        },
        {
          desc: "Čtvrtletní práce",
          gained: 35,
          max: 50,
          pct: 70,
          color: "warning",
        },
        { desc: "Domácí úkol", gained: 9, max: 10, pct: 90, color: "success" },
      ],
    },
    {
      id: 2,
      name: "Angličtina",
      avg: 92,
      color: "success",
      grades: [
        {
          desc: "Vocabulary Test",
          gained: 50,
          max: 50,
          pct: 100,
          color: "success",
        },
        { desc: "Essay", gained: 17, max: 20, pct: 85, color: "success" },
      ],
    },
    {
      id: 3,
      name: "Fyzika",
      avg: 42,
      color: "danger",
      grades: [
        {
          desc: "Laboratorní práce",
          gained: 5,
          max: 20,
          pct: 25,
          color: "danger",
        },
        { desc: "Test - Síla", gained: 12, max: 20, pct: 60, color: "warning" },
      ],
    },
  ]);

  const [activeId, setActiveId] = useState(1);
  const activeSubject = subjects.find((s) => s.id === activeId);

  return (
    <div className="d-flex vh-100 overflow-hidden bg-light font-sans">
      {/* --- 1. LEVÝ SIDEBAR --- */}
      <div
        className="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark"
        style={{ width: "280px" }}
      >
        <div className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none px-2">
          <span className="fs-4 fw-bold">🎓 GradeTracker</span>
        </div>
        <hr className="text-secondary" />

        <ul className="nav nav-pills flex-column mb-auto">
          {subjects.map((sub) => (
            <li className="nav-item mb-1" key={sub.id}>
              <a
                href="#"
                className={`nav-link d-flex justify-content-between align-items-center ${activeId === sub.id ? "active" : "text-white"
                  }`}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveId(sub.id);
                }}
                style={
                  activeId === sub.id ? { backgroundColor: "#4f46e5" } : {}
                } // Vlastní barva aktivního prvku
              >
                {sub.name}
                <span
                  className={`badge bg-${sub.color} text-${sub.color === "warning" ? "dark" : "white"
                    }`}
                >
                  {sub.avg}%
                </span>
              </a>
            </li>
          ))}
        </ul>

        <hr className="text-secondary" />
        <button className="btn btn-outline-secondary w-100 text-light border-secondary hover-white">
          + Nový předmět
        </button>
        <div className="mt-auto pt-3 border-top border-secondary mt-3">
          <a
            href="#"
            className="d-flex align-items-center text-white text-decoration-none dropdown-toggle"
          >
            {/* Avatar (kruh s iniciály) */}
            <div
              className="rounded-circle bg-primary d-flex justify-content-center align-items-center me-2 text-white fw-bold"
              style={{ width: "32px", height: "32px" }}
            >
              JS
            </div>
            <strong>Jan Student</strong>
          </a>
        </div>
      </div>

      {/* --- 2. HLAVNÍ OBSAH --- */}
      <div className="flex-grow-1 overflow-auto p-4 p-md-5">
        {/* Hlavička */}
        <header className="d-flex justify-content-between align-items-center mb-5 border-bottom pb-4">
          <div>
            <h1 className="display-5 fw-bold text-dark mb-1">
              {activeSubject.name}
            </h1>
            <p className="text-muted mb-0">Detailní přehled a analýza známek</p>
          </div>
          <div className="text-end">
            <span className="d-block text-muted small text-uppercase fw-bold tracking-wider">
              Průměr
            </span>
            <span className={`display-4 fw-bold text-${activeSubject.color}`}>
              {activeSubject.avg} <span className="fs-4 text-muted">%</span>
            </span>
          </div>
        </header>

        <div className="row g-4">
          {/* LEVÝ SLOUPEC: Tabulka */}
          <div className="col-lg-8">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-header bg-white py-3 border-bottom border-light">
                <h5 className="mb-0 fw-bold text-secondary">
                  📜 Historie známek
                </h5>
              </div>
              <div className="table-responsive">
                <table className="table table-hover mb-0 align-middle">
                  <thead className="table-light text-secondary small text-uppercase">
                    <tr>
                      <th scope="col" className="ps-4 py-3">
                        Popis aktivity
                      </th>
                      <th scope="col" className="text-center">
                        Body
                      </th>
                      <th scope="col" className="text-center">
                        Max
                      </th>
                      <th scope="col" className="text-end pe-4">
                        Úspěšnost
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeSubject.grades.map((g, index) => (
                      <tr key={index}>
                        <td className="ps-4 fw-medium text-dark">{g.desc}</td>
                        <td className="text-center fw-bold">{g.gained}</td>
                        <td className="text-center text-muted">{g.max}</td>
                        <td className="text-end pe-4">
                          <span
                            className={`badge bg-${g.color}-subtle text-${g.color} border border-${g.color}-subtle px-3 py-2 rounded-pill`}
                          >
                            {g.pct}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Prázdný stav nebo patička */}
              <div className="card-footer bg-white text-center py-3 border-0">
                <button className="btn btn-light text-primary fw-bold hover-bg-gray">
                  + Přidat záznam
                </button>
              </div>
            </div>
          </div>

          {/* PRAVÝ SLOUPEC: Předvídač */}
          <div className="col-lg-4">
            {/* Karta Předvídače (Gradient) */}
            <div
              className="card border-0 shadow text-white mb-4"
              style={{
                background: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
              }}
            >
              <div className="card-body p-4">
                <div className="d-flex align-items-center mb-4">
                  <div className="bg-white bg-opacity-25 rounded-circle p-2 me-3">
                    <span className="fs-4">🔮</span>
                  </div>
                  <div>
                    <h4 className="card-title mb-0 fw-bold">Předvídač</h4>
                    <small className="text-white-50">What-if analýza</small>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="text-white-50 small text-uppercase fw-bold mb-1">
                    Předpokládané body
                  </label>
                  <div className="d-flex gap-2">
                    <input
                      type="number"
                      className="form-control bg-white bg-opacity-10 border-0 text-white placeholder-white-50"
                      placeholder="Získáno"
                    />
                    <span className="align-self-center">/</span>
                    <input
                      type="number"
                      className="form-control bg-white bg-opacity-10 border-0 text-white placeholder-white-50"
                      placeholder="Max"
                    />
                  </div>
                </div>

                <div className="mt-4 pt-3 border-top border-white border-opacity-25 text-center">
                  <p className="mb-0 text-white-50 small">
                    Nový průměr by byl:
                  </p>
                  <div className="fs-1 fw-bold">-- %</div>
                </div>
              </div>
            </div>

            {/* Info Karta */}
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <h6 className="fw-bold text-muted text-uppercase small mb-3">
                  💡 Tip pro zlepšení
                </h6>
                <p className="text-secondary small mb-0">
                  Pokud chceš dosáhnout na{" "}
                  <strong className="text-dark">80%</strong> (zlepšení známky),
                  musíš v příštím testu získat minimálně 90% bodů.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
