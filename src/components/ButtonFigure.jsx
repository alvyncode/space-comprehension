// On ajoute isOpen et onClick dans les paramètres
const ButtonFigure = ({nom, imageSource, altImage, onClick, isOpen}) => {
    return(
    <button 
        onClick={onClick}
        // Si ouvert : grand bouton (size-32). Si fermé : petit bouton (size-14)
        className={`flex flex-col items-center justify-center rounded-2xl hover:bg-amber-50 transition-all duration-300 ${isOpen ? 'size-32 p-2' : 'size-14 p-1'}`}
    >
        <img 
            src={imageSource} 
            alt={altImage} 
            // On réduit l'image si le menu est fermé
            className={`transition-all duration-300 ${isOpen ? 'w-16' : 'w-8'}`} 
        />
        
        {/* On n'affiche le texte QUE si le menu est ouvert */}
        {isOpen && (
            <label className='text-xl mt-2 cursor-pointer pointer-events-none'>
                {nom}
            </label>
        )}
    </button>
    );
}

export default ButtonFigure;