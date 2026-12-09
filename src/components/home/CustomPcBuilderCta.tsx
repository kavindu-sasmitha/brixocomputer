'use client';

import React from 'react';
import Link from 'next/link';
import { Cpu, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';

export function CustomPcBuilderCta() {
  return (
    <section className="container builder-cta-section">
      <div className="builder-cta-box">
        <div className="builder-cta-text">
          <div className="section-tag" style={{ color: '#10B981' }}>
            Interactive Hardware Configurator
          </div>
          <h2>Design Your Dream PC.</h2>
          <p>
            Choose your CPU, Motherboard, GPU, DDR5 RAM, and liquid cooling with real-time socket compatibility, PSU wattage calculation, and live LKR pricing. Assembly is 100% FREE on full systems.
          </p>

          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#CCCCCC' }}>
              <CheckCircle2 size={16} color="#10B981" />
              <span>Real-time AM5 / LGA1700 Socket Match</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#CCCCCC' }}>
              <CheckCircle2 size={16} color="#10B981" />
              <span>Power Supply Wattage Safety Meter</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#CCCCCC' }}>
              <CheckCircle2 size={16} color="#10B981" />
              <span>Free Assembly & Cable Management</span>
            </div>
          </div>

          <Link href="/pc-builder" className="btn btn-accent btn-cut">
            <Cpu size={18} />
            <span>Launch PC Builder</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div style={{ flexShrink: 0, maxWidth: '400px', width: '100%' }}>
          <div
            style={{
              padding: '24px',
              backgroundColor: 'rgba(10, 10, 10, 0.85)',
              border: '1px solid #2A2A2A',
              clipPath: 'var(--corner-cut)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <span style={{ fontSize: '12px', textTransform: 'uppercase', color: '#888888', fontWeight: 700 }}>
                Live Rig Estimator
              </span>
              <span className="badge badge-new">Live Checks</span>
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '4px' }}>
              LKR 759,990
            </div>
            <div style={{ fontSize: '11.5px', color: '#10B981', marginBottom: '16px' }}>
              ✓ All 8 Components Compatible (Socket AM5 / 850W Gold)
            </div>

            <div style={{ borderTop: '1px solid #222222', paddingTop: '12px', fontSize: '12px', color: '#AAAAAA' }}>
              Includes 3-Year Brixo On-Site Warranty + Free Delivery
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
