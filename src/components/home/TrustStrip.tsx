'use client';

import React from 'react';
import { ShieldCheck, Award, Truck, CreditCard } from 'lucide-react';

export function TrustStrip() {
  const items = [
    {
      icon: <Award size={22} />,
      title: 'Genuine Products',
      sub: 'Brand-new sealed boxes with authentic serial check',
    },
    {
      icon: <ShieldCheck size={22} />,
      title: 'Official Warranty',
      sub: '1-3 Years authorized global & store warranty',
    },
    {
      icon: <Truck size={22} />,
      title: 'Fast Island-Wide Delivery',
      sub: 'Same-day Colombo, 24-48 hours outstation',
    },
    {
      icon: <CreditCard size={22} />,
      title: 'Easy Installments',
      sub: '3X with Koko & Mintpay, 0% bank cards',
    },
  ];

  return (
    <div className="trust-strip">
      <div className="container">
        <div className="trust-grid">
          {items.map((item, idx) => (
            <div key={idx} className="trust-item corner-cut-sm">
              <div className="trust-icon-box">{item.icon}</div>
              <div>
                <div className="trust-title">{item.title}</div>
                <div className="trust-sub">{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
