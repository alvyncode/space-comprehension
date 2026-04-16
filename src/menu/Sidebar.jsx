import { useState } from "react";
import LogoAnimated from "./AnimationLogo";
import MenuPrincipal from "./MenuPrincipal";
import NouveauVisuel from "../components/NouveauVisuel";
import GraphicFunctionView from "../components/GraphicFunction/GraphicFunctionView";

// 1. On récupère onAddFigure en prop depuis App.js
const Sidebar = ({ onAddFigure }) => {
  const [currentView, setCurrentView] = useState('menu');
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className={`fixed overflow-y-auto top-0 rounded-br-2xl rounded-tr-2xl left-0 h-full bg-white shadow-2xl z-10 flex flex-col transition-all duration-500 overflow-hidden ${isOpen ? "w-90" : "w-20"}`}>
      
      <div className="flex justify-left mx-3 my-10">
        <LogoAnimated isCollapsed={!isOpen} onClick={() => setIsOpen(!isOpen)} />
      </div>

      {/* CONTENEUR DE VUES */}
      <div className="relative flex-1">
        {/* VUE 1 : MENU PRINCIPAL */}
        <div className={`absolute my-30 w-full transition-transform duration-500 ease-in-out ${currentView === 'menu' ? 'translate-x-0' : '-translate-x-full'}`}>
          <MenuPrincipal 
            isOpen={isOpen} 
            onNavigate={(page) => setCurrentView(page)} 
          />
        </div>

        {/* VUE 2 : NOUVEAU VISUEL */}
        <div className={`absolute w-full transition-transform duration-500 ease-in-out ${currentView === 'nouveau_visuel' ? 'translate-x-0' : 'translate-x-full'}`}>
          <NouveauVisuel 
            isOpen={isOpen} 
            onBack={() => setCurrentView('menu')}
            // 2. On transmet la fonction à la vue qui contient les boutons
            onAddFigure={onAddFigure} 
          />
        </div>

        {/* VUE 3: AJOUT DE FONCTION GRAPHIQUE */}
        <div className={`absolute w-full transition-transform duration-500 ease-in-out ${currentView === 'fonction_graphique' ? 'translate-x-0' : 'translate-x-full'}`}>
          <GraphicFunctionView 
            isOpen={isOpen} 
            onBack={(page) => setCurrentView(page)}
          />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;