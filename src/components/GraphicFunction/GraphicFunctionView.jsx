const GraphicFunctionView = (isOpen, onBack)=>{
    if (!isOpen) return null;
    return(
        <div>
          <button onClick={onBack} className="text-blue-500 mb-4 self-start">
                ← Retour
          </button>
          <div>
            
          </div>
        </div>
    )
}
export default GraphicFunctionView;