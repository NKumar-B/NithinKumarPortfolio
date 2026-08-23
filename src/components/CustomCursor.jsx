import React, { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
  const cursorDotRef = useRef(null);
  const cursorOutlineRef = useRef(null);
  const [hidden, setHidden] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    // Avoid rendering custom cursor on touch/mobile devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    setHidden(false);

    const mouse = { x: 0, y: 0 }; // Actual mouse positions
    const outline = { x: 0, y: 0 }; // Outline positions (interpolated)

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      
      // Position the inner dot instantly
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      }
    };

    const handleMouseOver = (e) => {
      // Check if mouse is hovering over an interactive element
      const target = e.target;
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') || 
        target.closest('.social-icon') || 
        target.closest('.theme-toggle') ||
        target.closest('.chatbox-trigger') ||
        target.closest('.chat-header') ||
        target.closest('input') ||
        target.closest('textarea') ||
        window.getComputedStyle(target).cursor === 'pointer';
      
      setHovered(!!isInteractive);
    };

    const handleMouseDown = () => setClicked(true);
    const handleMouseUp = () => setClicked(false);
    const handleMouseLeave = () => setHidden(true);
    const handleMouseEnter = () => setHidden(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Smooth animation loop for the outer trailing circle (lerp)
    let animationFrameId;
    const animateOutline = () => {
      // Lerp logic: outline follows mouse with a delay factor of 0.15
      const ease = 0.15;
      outline.x += (mouse.x - outline.x) * ease;
      outline.y += (mouse.y - outline.y) * ease;

      if (cursorOutlineRef.current) {
        // Apply rotation or scale if clicked
        cursorOutlineRef.current.style.transform = `translate3d(${outline.x}px, ${outline.y}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(animateOutline);
    };
    animateOutline();

    // Inject styles to hide default cursor document-wide
    const style = document.createElement('style');
    style.innerHTML = `
      body, a, button, input, textarea, select, [role="button"], .social-icon, .theme-toggle, .chatbox-trigger {
        cursor: none !important;
      }
    `;
    document.head.appendChild(style);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      cancelAnimationFrame(animationFrameId);
      document.head.removeChild(style);
    };
  }, []);

  if (hidden) return null;

  return (
    <>
      {/* Inner solid dot */}
      <div
        ref={cursorDotRef}
        style={{
          position: 'fixed',
          top: -4,
          left: -4,
          width: '8px',
          height: '8px',
          backgroundColor: 'var(--accent-color)',
          borderRadius: '50%',
          transform: 'translate3d(-100px, -100px, 0)',
          pointerEvents: 'none',
          zIndex: 999999,
          transition: 'opacity 0.2s ease',
          opacity: hovered ? 0 : 1, // Hide dot when hovering to focus on outline
        }}
      />
      
      {/* Outer follow circle */}
      <div
        ref={cursorOutlineRef}
        style={{
          position: 'fixed',
          width: hovered ? '50px' : '30px',
          height: hovered ? '50px' : '30px',
          border: '1.5px solid var(--accent-color)',
          backgroundColor: hovered ? 'rgba(37, 99, 235, 0.1)' : 'transparent',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 999998,
          // Move origin to center
          top: hovered ? -25 : -15,
          left: hovered ? -25 : -15,
          transition: 'width 0.2s ease, height 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, top 0.2s ease, left 0.2s ease',
          transform: clicked ? 'scale(0.85)' : 'scale(1)',
        }}
      />
    </>
  );
};

export default CustomCursor;
