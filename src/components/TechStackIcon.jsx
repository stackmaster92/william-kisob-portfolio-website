import React from 'react';

const TechStackIcon = ({ TechStackIcon, Language }) => {
  const handleImageError = (e) => {
    e.target.style.display = 'none';
  };

  return (
    <div className="group p-6 rounded-xl bg-white border border-[#e0dfdc] hover:border-[#0a66c2] transition-all duration-300 ease-in-out flex flex-col items-center justify-center gap-3 hover:shadow-sm cursor-pointer">
      <img 
        src={TechStackIcon.startsWith('http') ? TechStackIcon : `/${TechStackIcon}`}
        alt={`${Language} icon`} 
        className="h-16 w-16 md:h-20 md:w-20 transform transition-transform duration-300"
        onError={handleImageError}
      />
      <span className="text-[#191919] font-semibold text-sm md:text-base tracking-wide">
        {Language}
      </span>
    </div>
  );
};

export default TechStackIcon;
