import React, { useState, useEffect, useRef } from 'react';

const LazyScrollSection = ({ children, minHeight = '400px', id }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    // Check if browser supports IntersectionObserver
    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Stop observing once section enters viewport
        }
      },
      {
        rootMargin: '250px 0px', // Preloads when section is 250px away from viewport
        threshold: 0.01
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
      observer.disconnect();
    };
  }, []);

  return (
    <div 
      ref={ref} 
      id={id} // Apply the section ID here to enable hash navigation links
      style={{ 
        minHeight: isVisible ? 'auto' : minHeight,
        width: '100%',
      }}
    >
      {isVisible ? children : null}
    </div>
  );
};

export default LazyScrollSection;
