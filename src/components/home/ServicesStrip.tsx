'use client';

import React from 'react';
import Link from 'next/link';
import { Wrench, Zap, Cpu, ArrowRight } from 'lucide-react';
import { buildWhatsAppUrl } from '@/data/products';

export function ServicesStrip() {
  return (
    <section className="container">
      <div className="services-strip-box corner-cut">
        <div style={{ maxWidth: '640px' }}>
          <div className="section-tag" style={{ color: '#2F6BFF' }}>
            Brixo Technical Lab
          </div>
          <h3 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '10px' }}>
            Need Hardware Repairs, Deep Cleaning or Thermal Upgrades?
          </h3>
          <p style={{ fontSize: '13.5px', color: '#A3A3A3', lineHeight: 1.6 }}>
            Our certified Colombo workshop provides chip-level micro-soldering, PTM7950 phase-change thermal paste servicing, and instant RAM & NVMe SSD expansions with original factory diagnostic tools.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
          <Link href="/services" className="btn btn-accent btn-cut">
            <Wrench size={16} />
            <span>Book a Service</span>
            <ArrowRight size={16} />
          </Link>
          <a
            href={buildWhatsAppUrl(
              'Hi Brixo Computers! I need a repair / thermal service / hardware upgrade consultation.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-cut"
          >
            <span>WhatsApp Technician</span>
          </a>
        </div>
      </div>
    </section>
  );
}
