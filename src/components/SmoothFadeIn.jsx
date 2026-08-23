import React, { useState, useEffect } from 'react';

const SmoothFadeIn = ({ children }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Tiny delay to ensure DOM is ready for transition properties
    const timer = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div 
      style={{
        opacity: mounted ? 1 : 0,
        transform: mounted ? 'translateY(0)' : 'translateY(25px)',
        transition: 'opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
        width: '100%'
      }}
    >
      {children}
    </div>
  );
};

export default SmoothFadeIn;
