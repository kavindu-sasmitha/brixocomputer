'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { TubesBackground } from '@/components/ui/TubesBackground';
import {
  ArrowRight,
  Cpu,
  Zap,
  MousePointer2,
  Sparkles,
  LayoutGrid
} from 'lucide-react';

export function HeroBanner() {
  const [isFullImmersion, setIsFullImmersion] = useState(false);

  return (
    <section className="hero-tubes-wrapper" style={{ position: 'relative' }}>
      {/* View Mode Switcher Button */}
      <div style={{ position: 'absolute', top: '24px', right: '28px', zIndex: 30 }}>
        <button
          className="hero-mode-toggle corner-cut-sm"
          onClick={() => setIsFullImmersion(!isFullImmersion)}
          title="Toggle between Fullscreen 3D Focus and Split Catalog View"
        >
          {isFullImmersion ? (
            <>
              <LayoutGrid size={13} color="var(--accent-blue)" />
              <span>Split Catalog View</span>
            </>
          ) : (
            <>
              <Sparkles size={13} color="var(--accent-cyan)" />
              <span>3D Fullscreen Focus</span>
            </>
          )}
        </button>
      </div>

      <TubesBackground className="hero-tubes-canvas" enableClickInteraction={true}>
        {isFullImmersion ? (
          /* =================================================================
             FULLSCREEN 3D FOCUS VIEW (Matching Kevin Levron Reference)
             ================================================================= */
          <div className="container" style={{ pointerEvents: 'none' }}>
            <div className="hero-immersion-view">
              <div className="hero-tagline-pill corner-cut-sm" style={{ pointerEvents: 'auto' }}>
                <Zap size={13} />
                <span>Flagship 2026 Computing Store</span>
              </div>

              {/* Bold Brixo Computers Typography */}
              <div style={{ pointerEvents: 'auto', userSelect: 'none' }}>
                <h1 className="hero-immersion-title">BRIXO</h1>
                <h2 className="hero-immersion-sub">COMPUTERS</h2>
              </div>

              <p className="hero-immersion-desc" style={{ pointerEvents: 'auto' }}>
                <strong>Power Your Performance.</strong> Move your cursor to interact with dynamic 3D neon tubes. Click anywhere on the screen to instantly randomize cyber neon lighting frequencies.
              </p>

              <div className="hero-actions" style={{ pointerEvents: 'auto', justifyContent: 'center' }}>
                <Link href="/shop" className="btn btn-primary btn-cut">
                  <span>Shop Flagship Catalog</span>
                  <ArrowRight size={16} />
                </Link>

                <Link href="/pc-builder" className="btn btn-accent btn-cut">
                  <Cpu size={16} />
                  <span>Custom PC Builder</span>
                </Link>
              </div>

              {/* Floating Bottom Hint */}
              <div className="hero-interactive-hint" style={{ marginTop: '36px' }}>
                <span className="pulse-dot" />
                <MousePointer2 size={14} style={{ color: 'var(--accent-cyan)' }} />
                <span>Click anywhere to randomize neon tube colors • Move cursor in 3D</span>
              </div>
            </div>
          </div>
        ) : (
          /* =================================================================
             SPLIT SHOWCASE VIEW (With Live Flagship Hardware Card)
             ================================================================= */
          <div className="container" style={{ pointerEvents: 'none' }}>
            <div className="hero-grid">
              {/* Hero Left Content */}
              <div className="hero-content" style={{ pointerEvents: 'auto' }}>
                <div className="hero-tagline-pill corner-cut-sm">
                  <Zap size={13} />
                  <span>Flagship 2026 Computing Store</span>
                </div>

                {/* Bold Brixo Computers Brand Headline */}
                <div className="hero-main-title">
                  <span className="hero-brand-name">BRIXO</span>
                  <span className="hero-brand-sub">COMPUTERS</span>
                </div>

                <p className="hero-subtitle">
                  <strong>Power Your Performance.</strong> Engineered for extreme gaming, creative workstations, and peak enterprise workloads. Discover Sri Lanka&apos;s most meticulously curated laptops, components, and bespoke custom PC builds.
                </p>

                <div className="hero-actions">
                  <Link href="/shop" className="btn btn-primary btn-cut">
                    <span>Shop Now</span>
                    <ArrowRight size={16} />
                  </Link>

                  <Link href="/pc-builder" className="btn btn-accent btn-cut">
                    <Cpu size={16} />
                    <span>Build Your PC</span>
                  </Link>
                </div>

                {/* Interactive 3D Cursor Hint */}
                <div className="hero-interactive-hint">
                  <span className="pulse-dot" />
                  <MousePointer2 size={14} style={{ color: 'var(--accent-cyan)' }} />
                  <span>Move cursor to guide 3D neon tubes • Click anywhere to randomize colors</span>
                </div>

                {/* Live Trust Stats Row */}
                <div className="hero-stats-row">
                  <div className="hero-stat-item">
                    <span className="hero-stat-num">100%</span>
                    <span className="hero-stat-label">Official Global Warranty</span>
                  </div>
                  <div className="hero-stat-item">
                    <span className="hero-stat-num">24h</span>
                    <span className="hero-stat-label">Island-wide Courier</span>
                  </div>
                  <div className="hero-stat-item">
                    <span className="hero-stat-num">3X</span>
                    <span className="hero-stat-label">Interest-Free Installments</span>
                  </div>
                </div>
              </div>

              {/* Hero Right Visual: Flagship Laptop with Glassmorphism & Corner Cut */}
              <div className="hero-visual" style={{ pointerEvents: 'auto' }}>
                <div className="hero-img-frame corner-cut">
                  <img
                    src="https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=1200&q=85"
                    alt="ASUS ROG Zephyrus G16 Flagship Laptop on Black"
                  />
                </div>

                {/* Floating Spec Tag echoing geometric styling */}
                <div className="hero-floating-tag corner-cut-sm">
                  <div className="floating-tag-title">Featured Flagship</div>
                  <div className="floating-tag-val">ROG Zephyrus G16 (2024 OLED)</div>
                  <div style={{ fontSize: '12px', color: '#2F6BFF', fontWeight: 700, marginTop: '2px' }}>
                    Intel Ultra 9 • RTX 4080 • 240Hz OLED
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </TubesBackground>
    </section>
  );
}

export default HeroBanner;
