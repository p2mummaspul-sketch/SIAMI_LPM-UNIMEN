import React, { useEffect, useState } from 'react';
import { loadCleanUnimenLogoDataUrl, UNIMEN_LOGO_URL } from '../utils/logoAsset';

interface UnimenLogoProps {
  className?: string;
  alt?: string;
}

export const UnimenLogo: React.FC<UnimenLogoProps> = ({
  className = 'w-9 h-9',
  alt = 'Logo Universitas Muhammadiyah Enrekang',
}) => {
  const [cleanSrc, setCleanSrc] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void loadCleanUnimenLogoDataUrl().then((url) => {
      if (active && url) {
        setCleanSrc(url);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <img
      src={cleanSrc || UNIMEN_LOGO_URL}
      alt={alt}
      referrerPolicy="no-referrer"
      className={`object-contain shrink-0 select-none ${
        cleanSrc ? '' : 'rounded-full'
      } ${className}`}
    />
  );
};
