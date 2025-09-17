import React from 'react';
import Image from 'next/image';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

export function Logo({ className = '', size = 'md', onClick }: LogoProps) {
  const sizeClasses = {
    sm: 'w-24 h-12',
    md: 'w-32 h-16',
    lg: 'w-48 h-24'
  };

  return (
    <div 
      className={`flex items-center space-x-3 ${onClick ? 'cursor-pointer hover:opacity-80 transition-opacity' : ''} ${className}`}
      onClick={onClick}
    >
      {/* Logo Image */}
      <div className={`relative ${sizeClasses[size]}`}>
        <Image
          src="/logo/IFD LOGO.png"
          alt="İktisadi Fikirler Derneği Logo"
          fill
          className="object-contain"
          priority
        />
      </div>
      
      {/* Text Label */}
      <div className="hidden sm:block">
        <div className="text-sm font-medium text-foreground leading-tight">
          İktisadi
        </div>
        <div className="text-xs text-muted-foreground leading-tight">
          Fikirler Derneği
        </div>
      </div>
    </div>
  );
}
