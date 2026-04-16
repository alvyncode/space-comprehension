import React, { useState } from 'react';
import GridBackground from './components/GridBackground';
import Sidebar from './menu/Sidebar';

function App() {
  const [figures, setFigures] = useState([]);
  const ajouterFigure = (nomFigure) => {
    console.log("BOUTON CLIQUÉ ! Figure demandée :", nomFigure);
    // Dans App.js
    const nouvelleFigure = {
      id: Date.now(),
      type: nomFigure,
      position: [0, 0, 0] // <- Mets tout à zéro pour tester (au centre de l'écran)
    };
    setFigures([...figures, nouvelleFigure]);
  };
    const supprimerFigure = (idAsupprimer) => {
      setFigures(figures.filter((figure) => figure.id !== idAsupprimer));
    };

  return (
    <div className="app-container w-100 flex">
      <div style={{ flex: 1 }}>
        <GridBackground figures={figures} supprimerFigure={supprimerFigure} />
      </div>
      <Sidebar onAddFigure={ajouterFigure} />
    </div>
  );
}

export default App;