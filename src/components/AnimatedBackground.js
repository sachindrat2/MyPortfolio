import { useEffect, useRef } from 'react';
import { useParallax } from './fx';
import './AnimatedBackground.css';

// Drifting gradient blobs + dot grid + a soft glow that follows the cursor.
const AnimatedBackground = () => {
  const glowRef = useRef(null);
  const blobLayer = useParallax(-0.05);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return undefined;
    let frame = 0;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (glowRef.current) glowRef.current.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`;
      });
    };
    window.addEventListener('pointermove', onMove);
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(frame); };
  }, []);

  return (
    <div className="animated-bg" aria-hidden>
      <div className="blob-layer" ref={blobLayer}>
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>
      <div className="dot-grid" />
      <div className="cursor-glow" ref={glowRef} />
    </div>
  );
};

export default AnimatedBackground;
