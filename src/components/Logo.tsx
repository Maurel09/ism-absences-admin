import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ 
  className = '', 
  size = 'md', 
  showText = true 
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20'
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl'
  };

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* Logo SVG */}
      <div className={`${sizeClasses[size]} flex-shrink-0`}>
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background */}
          <rect width="100" height="100" fill="#442A1B" rx="8"/>
          
          {/* ISM Text */}
          <text
            x="15"
            y="25"
            className="fill-[#D17E1F] font-bold"
            fontSize="16"
            fontFamily="Arial, sans-serif"
          >
            ISM
          </text>
          
          {/* Architectural Structure */}
          {/* Base - 3 horizontal lines */}
          <line x1="20" y1="70" x2="80" y2="70" stroke="#D17E1F" strokeWidth="1.5"/>
          <line x1="20" y1="72" x2="80" y2="72" stroke="#D17E1F" strokeWidth="1.5"/>
          <line x1="20" y1="74" x2="80" y2="74" stroke="#D17E1F" strokeWidth="1.5"/>
          
          {/* Grid structure - 2 rows of 5 vertical rectangles */}
          {/* First row */}
          <rect x="25" y="45" width="8" height="20" stroke="#D17E1F" strokeWidth="1" fill="none"/>
          <rect x="35" y="45" width="8" height="20" stroke="#D17E1F" strokeWidth="1" fill="none"/>
          <rect x="45" y="45" width="8" height="20" stroke="#D17E1F" strokeWidth="1" fill="none"/>
          <rect x="55" y="45" width="8" height="20" stroke="#D17E1F" strokeWidth="1" fill="none"/>
          <rect x="65" y="45" width="8" height="20" stroke="#D17E1F" strokeWidth="1" fill="none"/>
          
          {/* Second row */}
          <rect x="25" y="35" width="8" height="20" stroke="#D17E1F" strokeWidth="1" fill="none"/>
          <rect x="35" y="35" width="8" height="20" stroke="#D17E1F" strokeWidth="1" fill="none"/>
          <rect x="45" y="35" width="8" height="20" stroke="#D17E1F" strokeWidth="1" fill="none"/>
          <rect x="55" y="35" width="8" height="20" stroke="#D17E1F" strokeWidth="1" fill="none"/>
          <rect x="65" y="35" width="8" height="20" stroke="#D17E1F" strokeWidth="1" fill="none"/>
          
          {/* Roof - 4 horizontal lines */}
          <line x1="22" y1="30" x2="78" y2="30" stroke="#D17E1F" strokeWidth="1.5"/>
          <line x1="22" y1="32" x2="78" y2="32" stroke="#D17E1F" strokeWidth="1.5"/>
          <line x1="22" y1="34" x2="78" y2="34" stroke="#D17E1F" strokeWidth="1.5"/>
          <line x1="22" y1="36" x2="78" y2="36" stroke="#D17E1F" strokeWidth="1.5"/>
          
          {/* Border */}
          <rect x="2" y="2" width="96" height="96" stroke="#D17E1F" strokeWidth="1" fill="none" rx="6"/>
        </svg>
      </div>
      
      {/* Text */}
      {showText && (
        <div className="flex flex-col">
          <span className={`${textSizes[size]} font-bold text-[#442A1B]`}>
            ISM
          </span>
          <span className="text-xs text-gray-600 font-medium">
            Gestion Absences
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
