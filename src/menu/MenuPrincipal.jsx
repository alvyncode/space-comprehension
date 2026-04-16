const MenuPrincipal = ({ isOpen, onNavigate }) => {
    return (
        <div className={`flex flex-col w-full ${isOpen ? "block" : "hidden"}`}>
            <button 
                onClick={() => onNavigate('nouveau_visuel')}
                className="w-full text-2xl text-left px-4 py-3 hover:bg-[#f2f1f1] transition-colors"
            >
                Nouveau Visuel
            </button>
            <button className="w-full text-2xl text-left px-4 py-3 hover:bg-[#f2f1f1] transition-colors">
                Notes
            </button>
            <button className="text-2xl text-left px-4 py-3 hover:bg-[#f2f1f1] transition-colors">
                Historique
            </button>
        </div>
    );
};
export default MenuPrincipal;