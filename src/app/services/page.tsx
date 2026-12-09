'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SERVICES, formatLKR, buildWhatsAppUrl } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import {
  Wrench,
  Search,
  CheckCircle2,
  Clock,
  ShieldCheck,
  ChevronRight,
  MessageCircle,
} from 'lucide-react';

export default function ServicesPage() {
  const { showToast } = useStore();
  const [jobQuery, setJobQuery] = useState('');
  const [jobResult, setJobResult] = useState<{
    id: string;
    device: string;
    status: string;
    eta: string;
    technician: string;
  } | null>(null);

  const [bookingForm, setBookingForm] = useState({
    name: '',
    phone: '',
    device: 'Gaming Laptop',
    service: 'Deep Thermal Clean & Repaste',
    description: '',
  });

  const handleTrackJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobQuery) {
      showToast('Please enter a job reference number', 'warning');
      return;
    }
    // Mock lookup
    setJobResult({
      id: jobQuery.toUpperCase(),
      device: 'ASUS ROG Strix G16 (2024)',
      status: 'In Progress: Liquid Metal Application & 24h Thermal Burn-In',
      eta: 'Ready for Pickup Today at 5:30 PM',
      technician: 'Chathura (Senior Micro-Soldering Specialist)',
    });
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(`Service appointment registered for ${bookingForm.name}! Our technician will contact you on WhatsApp.`, 'success');
    setBookingForm({
      name: '',
      phone: '',
      device: 'Gaming Laptop',
      service: 'Deep Thermal Clean & Repaste',
      description: '',
    });
  };

  return (
    <div style={{ padding: '30px 0 80px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#888888', marginBottom: '24px' }}>
          <Link href="/" style={{ color: '#AAAAAA' }}>Home</Link>
          <ChevronRight size={12} />
          <span style={{ color: '#FFFFFF', fontWeight: 600 }}>Technical Services & Repairs</span>
        </div>

        {/* Hero */}
        <div
          style={{
            background: 'radial-gradient(circle at 80% 50%, rgba(47, 107, 255, 0.15) 0%, #0A0A0A 70%)',
            border: '1px solid #222222',
            padding: '40px',
            marginBottom: '40px',
            clipPath: 'var(--corner-cut)',
          }}
        >
          <div className="section-tag">Brixo Certified Lab</div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>
            Hardware Repairs, Upgrades & Optimization
          </h1>
          <p style={{ color: '#A3A3A3', maxWidth: '640px', fontSize: '13.5px' }}>
            German Hakko micro-soldering stations, Thermal Grizzly Kryonaut Extreme repasting, and certified diagnostic tools for laptops and high-end gaming PCs.
          </p>
        </div>

        {/* Track Job Lookup Strip */}
        <div
          style={{
            backgroundColor: '#0C0C0C',
            border: '1px solid #222222',
            padding: '24px',
            marginBottom: '50px',
            clipPath: 'var(--corner-cut-sm)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>Track Repair Job Status</h3>
              <p style={{ fontSize: '12.5px', color: '#888888' }}>
                Enter your job sheet number (e.g., BX-JOB-1042) to check real-time technician diagnostic updates.
              </p>
            </div>

            <form onSubmit={handleTrackJob} style={{ display: 'flex', gap: '10px', maxWidth: '400px', width: '100%' }}>
              <input
                type="text"
                placeholder="Job Number (e.g. BX-1042)"
                value={jobQuery}
                onChange={(e) => setJobQuery(e.target.value)}
                style={{
                  flex: 1,
                  backgroundColor: '#141414',
                  border: '1px solid #2A2A2A',
                  padding: '10px 14px',
                  color: '#FFFFFF',
                  fontSize: '13px',
                }}
              />
              <button type="submit" className="btn btn-accent btn-cut-sm">
                <Search size={14} /> Track
              </button>
            </form>
          </div>

          {jobResult && (
            <div style={{ marginTop: '20px', padding: '16px', backgroundColor: '#141414', border: '1px solid #2F6BFF' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontWeight: 700, color: '#2F6BFF' }}>Job Reference: {jobResult.id}</span>
                <span style={{ fontSize: '12px', color: '#10B981', fontWeight: 600 }}>● {jobResult.status}</span>
              </div>
              <div style={{ fontSize: '13px', color: '#E5E5E5' }}>Device: {jobResult.device}</div>
              <div style={{ fontSize: '12px', color: '#888888', marginTop: '4px' }}>Technician: {jobResult.technician} • ETA: {jobResult.eta}</div>
            </div>
          )}
        </div>

        {/* Services Grid */}
        <div className="section-header">
          <div>
            <div className="section-tag">Available In Colombo</div>
            <h2 className="section-title">Our Technical Services</h2>
          </div>
        </div>

        <div className="grid grid-cols-3" style={{ marginBottom: '60px' }}>
          {SERVICES.map((srv) => (
            <div
              key={srv.id}
              style={{
                backgroundColor: '#0A0A0A',
                border: '1px solid #222222',
                padding: '28px',
                clipPath: 'var(--corner-cut)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      backgroundColor: '#141414',
                      border: '1px solid #2A2A2A',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#2F6BFF',
                    }}
                  >
                    <Wrench size={20} />
                  </div>
                  <span className="badge badge-sale">{srv.turnaround}</span>
                </div>

                <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>{srv.title}</h3>
                <p style={{ fontSize: '13px', color: '#A3A3A3', lineHeight: 1.55, marginBottom: '20px' }}>
                  {srv.desc}
                </p>
              </div>

              <div style={{ borderTop: '1px solid #1C1C1C', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '14px', fontWeight: 800, color: '#FFFFFF' }}>{srv.price}</span>
                <a
                  href={buildWhatsAppUrl(
                    `Hi Brixo Computers! I would like to book this service: *${srv.title}* (${srv.price}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-cut-sm"
                  style={{ fontSize: '12px', padding: '6px 12px' }}
                >
                  Book via WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Online Booking Form */}
        <div
          style={{
            backgroundColor: '#0A0A0A',
            border: '1px solid #222222',
            padding: '40px',
            clipPath: 'var(--corner-cut)',
          }}
        >
          <div className="section-tag">Book Online</div>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Schedule a Repair or Upgrade</h2>
          <p style={{ color: '#888888', fontSize: '13.5px', marginBottom: '28px' }}>
            Drop off your computer at our showroom or request door-to-door courier pickup across the Western Province.
          </p>

          <form onSubmit={handleBookingSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <label style={{ fontSize: '12px', color: '#888888', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                Your Name *
              </label>
              <input
                type="text"
                required
                value={bookingForm.name}
                onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                placeholder="e.g. Kasun Silva"
                style={{ width: '100%', backgroundColor: '#141414', border: '1px solid #2A2A2A', padding: '12px', color: '#FFF' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '12px', color: '#888888', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                Phone Number (WhatsApp) *
              </label>
              <input
                type="text"
                required
                value={bookingForm.phone}
                onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                placeholder="+94 77 XXX XXXX"
                style={{ width: '100%', backgroundColor: '#141414', border: '1px solid #2A2A2A', padding: '12px', color: '#FFF' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '12px', color: '#888888', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                Device Type *
              </label>
              <select
                value={bookingForm.device}
                onChange={(e) => setBookingForm({ ...bookingForm, device: e.target.value })}
                style={{ width: '100%', backgroundColor: '#141414', border: '1px solid #2A2A2A', padding: '12px', color: '#FFF' }}
              >
                <option value="Gaming Laptop">Gaming Laptop (ASUS ROG, MSI, Legion, Alienware)</option>
                <option value="Custom Desktop PC">Custom Desktop PC</option>
                <option value="Apple MacBook">Apple MacBook Pro / Air</option>
                <option value="Business Laptop">Business Ultrabook / ThinkPad</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '12px', color: '#888888', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                Requested Service *
              </label>
              <select
                value={bookingForm.service}
                onChange={(e) => setBookingForm({ ...bookingForm, service: e.target.value })}
                style={{ width: '100%', backgroundColor: '#141414', border: '1px solid #2A2A2A', padding: '12px', color: '#FFF' }}
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title} ({s.price})
                  </option>
                ))}
              </select>
            </div>

            <div style={{ gridColumn: 'span 2' }}>
              <label style={{ fontSize: '12px', color: '#888888', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                Issue Description / Symptoms
              </label>
              <textarea
                rows={3}
                value={bookingForm.description}
                onChange={(e) => setBookingForm({ ...bookingForm, description: e.target.value })}
                placeholder="e.g. Overheating above 90C under game load, need Kryonaut repaste and fan clean..."
                style={{ width: '100%', backgroundColor: '#141414', border: '1px solid #2A2A2A', padding: '12px', color: '#FFF' }}
              />
            </div>

            <div style={{ gridColumn: 'span 2' }}>
              <button type="submit" className="btn btn-accent btn-cut">
                Submit Service Booking
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
