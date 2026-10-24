import React, { useState } from 'react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackText?: string;
  fallbackBg?: string;
}

const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = '',
  fallbackIcon = '🚗',
  fallbackText = '',
  fallbackBg = 'from-[#E8C9A0] to-[#D4A574]'
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${fallbackBg} ${className}`}>
        <div className="text-center p-4">
          <div className="text-4xl mb-2">{fallbackIcon}</div>
          {fallbackText && <p className="text-xs text-[#6B5437] font-semibold">{fallbackText}</p>}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
    />
  );
};

export default ImageWithFallback;
