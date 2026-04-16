import React from 'react';

const LogoAnimated = ({ isCollapsed, onClick, className }) => {
  const transitionClass = "transition-all duration-500 ease-in-out";
  const hideClass = isCollapsed ? "opacity-0 max-w-0" : "opacity-100 max-w-[220px]";

  return (
    <button 
      onClick={onClick}
      className={`text-3xl font-bold flex items-center gap-0 group ${className}`} 
    >
      <span className="text-black group-hover:text-[#262626] transition-colors">S</span>
      <span className={`${transitionClass} ${hideClass} overflow-hidden whitespace-nowrap`}>pace</span>
      <span className="text-black group-hover:text-[#262626] transition-colors">C</span>
      <span className={`${transitionClass} ${hideClass} overflow-hidden whitespace-nowrap`}>omprehension</span>
    </button>
  );
};

export default LogoAnimated;