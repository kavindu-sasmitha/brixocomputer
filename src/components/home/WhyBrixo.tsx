'use client';

import React from 'react';
import { Award, Users, Package, ShieldCheck } from 'lucide-react';

export function WhyBrixo() {
  const stats = [
    {
      num: '10+',
      title: 'Years in Business',
      desc: 'Trusted by Sri Lanka’s top gamers, software engineers, universities, and creative studios.',
      icon: <Award size={24} color="#2F6BFF" />,
    },
    {
      num: '25,000+',
      title: 'Happy Customers',
      desc: 'Thousands of high-spec custom rigs built, laptops delivered, and verified 5-star ratings.',
      icon: <Users size={24} color="#2F6BFF" />,
    },
    {
      num: '1,200+',
      title: 'Products in Stock',
      desc: 'Extensive inventory from high-end graphics cards to flagship OLED ultrabooks ready for dispatch.',
      icon: <Package size={24} color="#2F6BFF" />,
    },
    {
      num: '100%',
      title: 'Official Warranty',
      desc: 'Direct authorization with zero grey-market copies. Genuine serial registration on spot.',
      icon: <ShieldCheck size={24} color="#2F6BFF" />,
    },
  ];

  return (
    <section style={{ padding: '70px 0', borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container">
        <div className="section-header" style={{ justifyContent: 'center', textAlign: 'center' }}>
          <div>
            <div className="section-tag" style={{ justifyContent: 'center' }}>
              The Brixo Standard
            </div>
            <h2 className="section-title">Why Gamers & Pros Choose Brixo</h2>
            <p className="section-subtitle" style={{ margin: '8px auto 0' }}>
              We don&apos;t just sell computers; we engineer performance experiences that last.
            </p>
          </div>
        </div>

        <div className="why-brixo-grid">
          {stats.map((s, i) => (
            <div key={i} className="why-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="why-number">{s.num}</span>
                {s.icon}
              </div>
              <h3 className="why-title">{s.title}</h3>
              <p className="why-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
