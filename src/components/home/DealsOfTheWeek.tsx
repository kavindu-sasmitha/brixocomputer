'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/ui/ProductCard';
import { Timer, ArrowRight, Flame } from 'lucide-react';

export function DealsOfTheWeek() {
  const dealProducts = PRODUCTS.filter((p) => p.isDeal).slice(0, 4);

  // Live countdown timer state (e.g., 3 days, 14 hours, 28 mins, 45 secs)
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 14,
    minutes: 28,
    seconds: 45,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="deals-section">
      <div className="container">
        <div className="deals-header-wrap">
          <div>
            <div className="section-tag" style={{ color: '#FF334B' }}>
              <Flame size={14} />
              <span>Limited Stock Flash Deals</span>
            </div>
            <h2 className="section-title">Deals of the Week</h2>
            <p className="section-subtitle">
              Massive cash discounts and instant Koko installment savings on selected flagship models.
            </p>
          </div>

          {/* Real-Time Live Countdown */}
          <div className="countdown-box">
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginRight: '6px', color: '#888888', fontSize: '12px' }}>
              <Timer size={18} color="#FF334B" />
              <span>Ends in:</span>
            </div>

            <div className="countdown-unit">
              <div className="countdown-val">
                {String(timeLeft.days).padStart(2, '0')}
              </div>
              <div className="countdown-lbl">Days</div>
            </div>

            <span style={{ fontWeight: 800, color: '#444444' }}>:</span>

            <div className="countdown-unit">
              <div className="countdown-val">
                {String(timeLeft.hours).padStart(2, '0')}
              </div>
              <div className="countdown-lbl">Hours</div>
            </div>

            <span style={{ fontWeight: 800, color: '#444444' }}>:</span>

            <div className="countdown-unit">
              <div className="countdown-val">
                {String(timeLeft.minutes).padStart(2, '0')}
              </div>
              <div className="countdown-lbl">Mins</div>
            </div>

            <span style={{ fontWeight: 800, color: '#444444' }}>:</span>

            <div className="countdown-unit">
              <div className="countdown-val">
                {String(timeLeft.seconds).padStart(2, '0')}
              </div>
              <div className="countdown-lbl">Secs</div>
            </div>
          </div>
        </div>

        {/* Deals Cards */}
        <div className="grid grid-cols-4">
          {dealProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
