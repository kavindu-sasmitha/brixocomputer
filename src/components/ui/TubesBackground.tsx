'use client';

import React, { useEffect, useRef, useState } from 'react';

// Helper for random hex colors
const randomColors = (count: number) => {
  return new Array(count)
    .fill(0)
    .map(() => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'));
};

interface TubesBackgroundProps {
  children?: React.ReactNode;
  className?: string;
  enableClickInteraction?: boolean;
}

export function TubesBackground({
  children,
  className = '',
  enableClickInteraction = true
}: TubesBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const tubesRef = useRef<any>(null);

  useEffect(() => {
    let mounted = true;
    let cleanup: (() => void) | undefined;

    const initTubes = async () => {
      if (!canvasRef.current) return;

      try {
        // Native dynamic browser import (bypasses SSR / static bundling)
        const importDynamic = new Function('url', 'return import(url)');
        let module: any;

        try {
          module = await importDynamic('/lib/tubes1.min.js');
        } catch {
          module = await importDynamic(
            'https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js'
          );
        }

        const TubesCursor = module.default;

        if (!mounted || !canvasRef.current) return;

        // Brixo Signature Neon Palette (Electric Blue, Tech Cyan, Neon Violet)
        const app = TubesCursor(canvasRef.current, {
          tubes: {
            colors: ['#2F6BFF', '#00F0FF', '#7C3AED'],
            lights: {
              intensity: 220,
              colors: ['#2F6BFF', '#00F0FF', '#10B981', '#FFFFFF']
            }
          }
        });

        tubesRef.current = app;
        setIsLoaded(true);

        cleanup = () => {
          try {
            app.dispose?.();
          } catch (_) {}
        };
      } catch (error) {
        console.error('Failed to initialize 3D Tubes background:', error);
      }
    };

    initTubes();

    return () => {
      mounted = false;
      if (cleanup) cleanup();
    };
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    // Only randomize if clicking the background itself, not buttons or links
    const target = e.target as HTMLElement;
    if (target.closest('a, button, input, select, textarea')) return;

    if (!enableClickInteraction || !tubesRef.current) return;

    // Cyberpunk and Brixo curated neon color sets
    const presets = [
      { tubes: ['#2F6BFF', '#00F0FF', '#FFFFFF'], lights: ['#2F6BFF', '#00F0FF', '#7C3AED', '#FFFFFF'] },
      { tubes: ['#FF0055', '#00F0FF', '#FFE600'], lights: ['#FF0055', '#00F0FF', '#10B981', '#FFFFFF'] },
      { tubes: ['#10B981', '#00F0FF', '#2F6BFF'], lights: ['#10B981', '#3B82F6', '#00F0FF', '#7C3AED'] },
      { tubes: ['#8B5CF6', '#EC4899', '#3B82F6'], lights: ['#EC4899', '#8B5CF6', '#06B6D4', '#FFFFFF'] },
      { tubes: randomColors(3), lights: randomColors(4) }
    ];

    const chosen = presets[Math.floor(Math.random() * presets.length)];

    try {
      tubesRef.current.tubes?.setColors(chosen.tubes);
      tubesRef.current.tubes?.setLightsColors(chosen.lights);
    } catch (_) {}
  };

  return (
    <div
      className={`tubes-container ${className}`}
      onClick={handleClick}
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '450px',
        overflow: 'hidden',
        backgroundColor: '#000000'
      }}
    >
      {/* 3D WebGL Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          display: 'block',
          touchAction: 'none',
          zIndex: 1,
          opacity: isLoaded ? 1 : 0,
          transition: 'opacity 0.6s ease'
        }}
      />

      {/* Subtle radial ambient vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: 'radial-gradient(circle at 50% 50%, transparent 40%, rgba(0, 0, 0, 0.75) 100%)',
          zIndex: 2
        }}
      />

      {/* Content Overlay */}
      <div
        style={{
          position: 'relative',
          zIndex: 3,
          width: '100%',
          height: '100%'
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default TubesBackground;
