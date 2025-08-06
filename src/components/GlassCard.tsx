import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  blur?: 'sm' | 'md' | 'lg';
  opacity?: 'low' | 'medium' | 'high';
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className = '', 
  blur = 'md',
  opacity = 'medium'
}) => {
  const blurClasses = {
    sm: 'backdrop-blur-sm',
    md: 'backdrop-blur-md',
    lg: 'backdrop-blur-lg'
  };

  const opacityClasses = {
    low: 'bg-white/5',
    medium: 'bg-white/10',
    high: 'bg-white/20'
  };

  return (
    <div className={`
      ${blurClasses[blur]} 
      ${opacityClasses[opacity]}
      border border-white/20 
      rounded-2xl 
      shadow-xl 
      shadow-black/10
      ${className}
    `}>
      {children}
    </div>
  );
};
