import React from 'react';
import Link from 'next/link';
import { STORE_INFO } from '@/data/products';
import { Award, ShieldCheck, Cpu, Users, ChevronRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div style={{ padding: '30px 0 80px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#888888', marginBottom: '24px' }}>
          <Link href="/" style={{ color: '#AAAAAA' }}>Home</Link>
          <ChevronRight size={12} />
          <span style={{ color: '#FFFFFF', fontWeight: 600 }}>About Us</span>
        </div>

        {/* Hero */}
        <div
          style={{
            background: 'radial-gradient(circle at 80% 50%, rgba(47, 107, 255, 0.15) 0%, #0A0A0A 70%)',
            border: '1px solid #222222',
            padding: '48px',
            marginBottom: '48px',
            clipPath: 'var(--corner-cut)',
          }}
        >
          <div className="section-tag">About Brixo Computers</div>
          <h1 style={{ fontSize: '3rem', marginBottom: '12px' }}>
            Power Your Performance.
          </h1>
          <p style={{ color: '#A3A3A3', maxWidth: '700px', fontSize: '15px', lineHeight: 1.6 }}>
            Founded in Colombo with an obsessive focus on hardware excellence, Brixo Computers is Sri Lanka&apos;s leading retailer and custom PC builder for tournament esports gamers, 3D artists, machine learning researchers, and enterprise IT departments.
          </p>
        </div>

        {/* Story & Philosophy */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', marginBottom: '60px', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '2rem', marginBottom: '16px' }}>
              The Geometric Standard
            </h2>
            <p style={{ color: '#CCCCCC', fontSize: '14px', lineHeight: 1.7, marginBottom: '16px' }}>
              Our logo—the sharp, isometric hexagon &quot;B&quot;—embodies the architectural precision of microchips, silicon wafers, and modern desktop engineering. We believe performance is not just a spec sheet; it is the confidence of zero thermal throttling under crunch-time render jobs.
            </p>
            <p style={{ color: '#CCCCCC', fontSize: '14px', lineHeight: 1.7 }}>
              Every desktop system leaving our Colombo technical workshop undergoes 24 hours of non-stop AIDA64 stress testing, MemTest86 memory diagnosis, and calibrated thermal imaging.
            </p>
          </div>

          <div style={{ position: 'relative' }}>
            <img
              src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80"
              alt="Brixo Workshop"
              style={{ width: '100%', borderRadius: '4px', border: '1px solid #222222', clipPath: 'var(--corner-cut)' }}
            />
          </div>
        </div>

        {/* 4 Pillars */}
        <div className="why-brixo-grid">
          <div className="why-box">
            <Award size={24} color="#2F6BFF" />
            <h3 className="why-title">100% Genuine Sealed Units</h3>
            <p className="why-desc">Direct authorized brand supply chain guarantees brand new hardware with intact security seals.</p>
          </div>
          <div className="why-box">
            <ShieldCheck size={24} color="#2F6BFF" />
            <h3 className="why-title">Official Global Warranty</h3>
            <p className="why-desc">We register your serial numbers directly with ASUS, Apple, Lenovo, and MSI on the spot.</p>
          </div>
          <div className="why-box">
            <Cpu size={24} color="#2F6BFF" />
            <h3 className="why-title">Bespoke PC Assembly</h3>
            <p className="why-desc">Handcrafted cable sleeving, custom water cooling loops, and sub-65°C thermal engineering.</p>
          </div>
          <div className="why-box">
            <Users size={24} color="#2F6BFF" />
            <h3 className="why-title">Dedicated WhatsApp Support</h3>
            <p className="why-desc">Real human engineers answering questions, recommending builds, and assisting 7 days a week.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
