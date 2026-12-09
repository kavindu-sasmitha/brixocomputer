'use client';

import React from 'react';
import { Play } from 'lucide-react';
import { STORE_INFO } from '@/data/products';

export function ReelsStrip() {
  const reels = [
    {
      title: 'Unboxing ASUS ROG Zephyrus G16 OLED',
      views: '42K Views',
      img: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Custom RTX 4090 Snow White Rig Assembly',
      views: '88K Views',
      img: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'MacBook Pro M3 Max Space Black First Look',
      views: '35K Views',
      img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Sub-60C Thermals on Ryzen 7800X3D Liquid Loop',
      views: '54K Views',
      img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80',
    },
  ];

  return (
    <section style={{ padding: '60px 0 20px', borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-tag" style={{ color: '#E1306C', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
              <span>@brixocomputers on Instagram & TikTok</span>
            </div>
            <h2 className="section-title">Latest Reels & Tech Benchmarks</h2>
            <p className="section-subtitle">
              Watch our daily build time-lapses, unboxings, thermal benchmark tests, and Colombo showroom drops.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <a
              href={STORE_INFO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="section-link"
            >
              <span>Follow on Instagram</span>
            </a>
            <a
              href={STORE_INFO.socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="section-link"
            >
              <span>Follow on TikTok</span>
            </a>
          </div>
        </div>

        <div className="reels-grid">
          {reels.map((reel, i) => (
            <a
              key={i}
              href={i % 2 === 0 ? STORE_INFO.socials.instagram : STORE_INFO.socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="reel-card"
            >
              <img src={reel.img} alt={reel.title} loading="lazy" />
              <div className="reel-overlay">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px', color: '#00F0FF' }}>
                    <Play size={14} fill="#00F0FF" />
                    <span style={{ fontSize: '11px', fontWeight: 700 }}>{reel.views}</span>
                  </div>
                  <div>{reel.title}</div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
