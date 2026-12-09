'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function PromoBannerGrid() {
  const banners = [
    {
      tag: 'Tournament Grade',
      title: 'Gaming Laptops',
      desc: 'RTX 40-Series powerhouses with 240Hz OLED panels and advanced vapor-chamber cooling.',
      cta: 'Explore Laptops',
      link: '/shop?category=laptops',
      img: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80',
    },
    {
      tag: 'Extreme Graphics',
      title: 'RTX 4090 & GPUs',
      desc: 'Uncompromising 4K frame rates, DLSS 3.5 AI upscaling, and dedicated Ray Tracing hardware.',
      cta: 'Shop Graphics Cards',
      link: '/shop?category=components&sub=Graphics%20Cards',
      img: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=800&q=80',
    },
    {
      tag: 'Apple Silicon',
      title: 'MacBook Pro M3 Max',
      desc: 'ProMotion XDR displays, 22-hour battery life, and staggering unified memory bandwidth.',
      cta: 'Discover MacBooks',
      link: '/shop?category=laptops&sub=MacBooks',
      img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    },
  ];

  return (
    <section className="container">
      <div className="promo-grid">
        {banners.map((b, i) => (
          <div key={i} className="promo-banner-card">
            <img
              src={b.img}
              alt={b.title}
              className="promo-banner-bg"
              loading="lazy"
            />
            <div className="promo-banner-overlay" />
            <div className="promo-banner-content">
              <span className="promo-tag">{b.tag}</span>
              <h3 className="promo-title">{b.title}</h3>
              <p className="promo-desc">{b.desc}</p>
              <Link href={b.link} className="btn btn-primary btn-cut-sm">
                <span>{b.cta}</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
