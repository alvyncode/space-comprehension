const GraphicFunctionButton = ({onNavigate})=>{
    return(
        <button className=' px-4 w- py-0 my-15 h-15 w-full left-0 text-xl  hover:bg-amber-50'
        onClick={() => onNavigate('fonction_graphique')}>Ajouter une fonction</button>
    )
}
export default GraphicFunctionButton;