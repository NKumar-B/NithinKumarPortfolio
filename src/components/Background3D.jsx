import React, { useEffect, useRef } from 'react';
import { useTheme } from './ThemeContext';

const Background3D = () => {
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  
  // Track mouse coordinates with refs to avoid triggering render cycles
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    
    // Set up canvas dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Mouse movement listener on window
    const handleMouseMove = (e) => {
      // Normalize mouse coordinates to range from -0.5 to 0.5
      mouseRef.current.targetX = (e.clientX / window.innerWidth) - 0.5;
      mouseRef.current.targetY = (e.clientY / window.innerHeight) - 0.5;
    };
    
    // Touch movement support for mobile
    const handleTouchMove = (e) => {
      if (e.touches.length > 0) {
        mouseRef.current.targetX = (e.touches[0].clientX / window.innerWidth) - 0.5;
        mouseRef.current.targetY = (e.touches[0].clientY / window.innerHeight) - 0.5;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);
    
    // Initialize 3D particles
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 50 : 100;
    const particles = [];
    const fov = 400; // Field of view depth
    
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: (Math.random() - 0.5) * 800,
        y: (Math.random() - 0.5) * 800,
        z: Math.random() * 800 - 400,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        vz: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 1,
      });
    }

    // Determine colors based on active theme
    const isDark = theme === 'dark';
    const primaryColor = isDark ? '59, 130, 246' : '37, 99, 235'; // blue-500 : blue-600
    const secondaryColor = isDark ? '139, 92, 246' : '79, 70, 229'; // violet-500 : indigo-600
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Interpolate mouse movement for smooth camera rotation (lerp)
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;
      
      // Compute 3D rotation angles (yaw & pitch)
      const angleY = mouseRef.current.x * 0.5; // Max horizontal rotation in rad
      const angleX = -mouseRef.current.y * 0.5; // Max vertical rotation in rad
      
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      
      const projectedParticles = [];
      
      // Update, rotate, and project particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        
        // 1. Move particle slightly
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;
        
        // Wrap coordinates if they drift outside our 3D box boundaries
        if (p.x < -400) p.x = 400;
        if (p.x > 400) p.x = -400;
        if (p.y < -400) p.y = 400;
        if (p.y > 400) p.y = -400;
        if (p.z < -400) p.z = 400;
        if (p.z > 400) p.z = -400;
        
        // 2. Rotate around Y axis
        let x1 = p.x * cosY - p.z * sinY;
        let z1 = p.z * cosY + p.x * sinY;
        
        // Rotate around X axis
        let y2 = p.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + p.y * sinX;
        
        // Position camera relative to the scene
        const depth = z2 + 500;
        if (depth <= 0) continue;
        
        const scale = fov / depth;
        const screenX = x1 * scale + canvas.width / 2;
        const screenY = y2 * scale + canvas.height / 2;
        
        projectedParticles.push({
          x: screenX,
          y: screenY,
          depth: depth,
          scale: scale,
          size: p.size,
          origX: x1,
          origY: y2,
          origZ: z2,
        });
      }
      
      // Draw constellation connection lines in 3D space
      ctx.lineWidth = 0.5;
      const maxDistance = isMobile ? 120 : 150;
      for (let i = 0; i < projectedParticles.length; i++) {
        const p1 = projectedParticles[i];
        for (let j = i + 1; j < projectedParticles.length; j++) {
          const p2 = projectedParticles[j];
          
          // Compute distance in rotated 3D space
          const dx = p1.origX - p2.origX;
          const dy = p1.origY - p2.origY;
          const dz = p1.origZ - p2.origZ;
          const dist3D = Math.sqrt(dx * dx + dy * dy + dz * dz);
          
          if (dist3D < maxDistance) {
            // Farther nodes get more transparent lines
            const alpha = (1 - dist3D / maxDistance) * 0.12;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${secondaryColor}, ${alpha})`;
            ctx.stroke();
          }
        }
      }
      
      // Draw projected particle dots
      for (let i = 0; i < projectedParticles.length; i++) {
        const p = projectedParticles[i];
        
        // Nodes closer to the viewer are larger and more opaque
        const alpha = Math.min(1, Math.max(0.1, (1000 - p.depth) / 800));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.scale * 0.7, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${primaryColor}, ${alpha * 0.75})`;
        ctx.fill();
      }
      
      animationFrameId = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);
  
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        pointerEvents: 'none',
        display: 'block',
      }}
    />
  );
};

export default Background3D;
