'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { STORE_INFO, buildWhatsAppUrl } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  ChevronRight,
} from 'lucide-react';

export default function ContactPage() {
  const { showToast } = useStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Sales Inquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Thank you! Your message has been sent to Brixo sales engineering.', 'success');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: 'Sales Inquiry',
      message: '',
    });
  };

  return (
    <div style={{ padding: '30px 0 80px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#888888', marginBottom: '24px' }}>
          <Link href="/" style={{ color: '#AAAAAA' }}>Home</Link>
          <ChevronRight size={12} />
          <span style={{ color: '#FFFFFF', fontWeight: 600 }}>Contact & Showroom</span>
        </div>

        <div className="section-header">
          <div>
            <div className="section-tag">Direct Communication</div>
            <h1 className="section-title">Get in Touch with Brixo</h1>
            <p className="section-subtitle">
              Visit our flagship store in Colombo 03 or speak directly with our hardware technicians.
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', marginBottom: '60px' }}>
          {/* Contact Details Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222222', padding: '28px', clipPath: 'var(--corner-cut)' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '16px' }}>Colombo Showroom</h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '13.5px', color: '#CCCCCC' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <MapPin size={18} color="#2F6BFF" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong>Flagship Address:</strong>
                    <div>{STORE_INFO.address}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <Phone size={18} color="#2F6BFF" style={{ flexShrink: 0 }} />
                  <div>
                    <strong>Hotline: </strong>
                    <a href={`tel:${STORE_INFO.phone}`} style={{ color: '#FFFFFF' }}>{STORE_INFO.phone}</a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <MessageCircle size={18} color="#25D366" style={{ flexShrink: 0 }} />
                  <div>
                    <strong>WhatsApp Direct: </strong>
                    <a
                      href={buildWhatsAppUrl('Hi Brixo Computers! I have an inquiry regarding your products.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#25D366', fontWeight: 600 }}
                    >
                      {STORE_INFO.whatsapp} (Instant Chat)
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <Mail size={18} color="#2F6BFF" style={{ flexShrink: 0 }} />
                  <div>
                    <strong>Sales Email: </strong>
                    <a href={`mailto:${STORE_INFO.email}`} style={{ color: '#FFFFFF' }}>{STORE_INFO.email}</a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <Clock size={18} color="#2F6BFF" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong>Business Hours:</strong>
                    <div>{STORE_INFO.hours}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Preview Card */}
            <div
              style={{
                backgroundColor: '#0A0A0A',
                border: '1px solid #222222',
                padding: '24px',
                clipPath: 'var(--corner-cut)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontSize: '13px', fontWeight: 700, color: '#FFFFFF' }}>Showroom Map Location</span>
                <span className="badge badge-sale">Colombo 03</span>
              </div>
              <div
                style={{
                  height: '180px',
                  backgroundColor: '#141414',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                  gap: '8px',
                  border: '1px solid #2A2A2A',
                }}
              >
                <MapPin size={32} color="#2F6BFF" />
                <span style={{ fontSize: '13px', color: '#AAAAAA' }}>Brixo Flagship Showroom, Galle Road</span>
                <a
                  href="https://maps.google.com/?q=Galle+Road+Colombo+03"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent btn-cut-sm"
                  style={{ marginTop: '4px' }}
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div
            style={{
              backgroundColor: '#0A0A0A',
              border: '1px solid #222222',
              padding: '36px',
              clipPath: 'var(--corner-cut)',
            }}
          >
            <h3 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Send Us a Message</h3>
            <p style={{ color: '#888888', fontSize: '13px', marginBottom: '24px' }}>
              Have questions regarding custom PC builds, laptop stock availability or corporate procurement? Fill in the details below.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '12px', color: '#888', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{ width: '100%', backgroundColor: '#141414', border: '1px solid #2A2A2A', padding: '12px', color: '#FFF' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '12px', color: '#888', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{ width: '100%', backgroundColor: '#141414', border: '1px solid #2A2A2A', padding: '12px', color: '#FFF' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '12px', color: '#888', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    style={{ width: '100%', backgroundColor: '#141414', border: '1px solid #2A2A2A', padding: '12px', color: '#FFF' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '12px', color: '#888', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                  Subject
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  style={{ width: '100%', backgroundColor: '#141414', border: '1px solid #2A2A2A', padding: '12px', color: '#FFF' }}
                >
                  <option value="Sales Inquiry">Laptop / Desktop Sales Inquiry</option>
                  <option value="Custom PC Build">Custom PC Build Quotation</option>
                  <option value="Warranty & Repair">Warranty Claim or Repair Status</option>
                  <option value="Corporate / Bulk">Corporate / University Procurement</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '12px', color: '#888', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                  Message *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us what machine or hardware you are looking for..."
                  style={{ width: '100%', backgroundColor: '#141414', border: '1px solid #2A2A2A', padding: '12px', color: '#FFF' }}
                />
              </div>

              <button type="submit" className="btn btn-accent btn-cut">
                <span>Send Message</span>
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
