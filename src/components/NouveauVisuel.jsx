import ButtonFigure from './ButtonFigure';

const NouveauVisuel = ({ isOpen, onBack, onAddFigure }) => {
  return (
    <div className="p-4 flex flex-col items-center">
      {/* Le bouton retour s'adapte aussi si le menu est fermé */}
      <button onClick={onBack} className="mb-6 font-bold text-gray-600 hover:text-black self-start">
        {isOpen ? "← Retour au menu" : "←"}
      </button>

      {/* On remplace DisclosurePanel par une div classique */}
      <div className={`flex flex-wrap gap-4 ${isOpen ? 'justify-start' : 'justify-center'}`}>
          <ButtonFigure 
              nom="Cube" 
              imageSource="../src/assets/cube.png" 
              altImage="image_cube"
              onClick={() => onAddFigure('Cube')} 
              isOpen={isOpen}
          />
          <ButtonFigure 
              nom="Tétraèdre" 
              imageSource="../src/assets/Tetrahedron.png" 
              altImage="image_tetraedre"
              onClick={() => onAddFigure('Tétraèdre')} 
              isOpen={isOpen}
          />
          <ButtonFigure 
              nom="Plan" 
              imageSource="../src/assets/plan.png" 
              altImage="image_plan"
              onClick={() => onAddFigure('Plan')} 
              isOpen={isOpen}
          />
          <ButtonFigure 
              nom="Droite" 
              imageSource="../src/assets/droite.png" 
              altImage="image_droite"
              onClick={() => onAddFigure('Droite')} 
              isOpen={isOpen}
          />
      </div>
    </div>
  );
};

export default NouveauVisuel;