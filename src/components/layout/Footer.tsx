'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { STORE_INFO, CATEGORIES, buildWhatsAppUrl } from '@/data/products';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Send,
  MessageCircle,
} from 'lucide-react';

export function Footer() {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address', 'warning');
      return;
    }
    showToast('Thank you for subscribing to Brixo VIP tech drops!', 'success');
    setEmail('');
  };

  return (
    <footer className="main-footer">
      <div className="container">
        {/* Newsletter Strip */}
        <div className="footer-newsletter-row">
          <div className="newsletter-text">
            <h3>Subscribe to Brixo Tech Intel</h3>
            <p>
              Get secret flash-sale prices, GPU drop alerts, and exclusive Sri Lanka installment deals.
            </p>
          </div>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              className="newsletter-input"
              placeholder="Enter your email address..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-accent btn-cut-sm">
              <span>Subscribe</span>
              <Send size={14} />
            </button>
          </form>
        </div>

        {/* Top 4-Column Grid */}
        <div className="footer-top-grid">
          {/* Brand & About */}
          <div className="footer-brand-col">
            <Link href="/" className="brand-logo">
              <img
                src="/images/logo.png"
                alt="Brixo Computers Logo"
                className="brand-mark-img"
              />
              <div className="brand-text">
                <span className="brand-name">BRIXO</span>
                <span className="brand-tagline">Power Your Performance</span>
              </div>
            </Link>

            <p className="footer-about">
              Sri Lanka&apos;s premier high-performance computing boutique. Official dealer for ASUS ROG, Apple, Lenovo, MSI, NVIDIA, and handcrafted custom liquid-cooled rigs.
            </p>

            <div className="social-links">
              {/* Facebook */}
              <a
                href={STORE_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="Facebook"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>

              {/* Instagram */}
              <a
                href={STORE_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="Instagram"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>

              {/* YouTube */}
              <a
                href={STORE_INFO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="YouTube"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43zM9.75 15.02V8.48l5.75 3.27z"/>
                </svg>
              </a>

              {/* TikTok */}
              <a
                href={STORE_INFO.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="TikTok"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href={buildWhatsAppUrl('Hi Brixo Computers! I would like to inquire about your products.')}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          {/* Categories Column */}
          <div>
            <div className="footer-col-title">Categories</div>
            <ul className="footer-links-list">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link href={`/shop?category=${cat.id}`} className="footer-link">
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/shop?category=pre-owned" className="footer-link">
                  Pre-Owned Certified
                </Link>
              </li>
              <li>
                <Link href="/pc-builder" className="footer-link" style={{ color: '#10B981', fontWeight: 600 }}>
                  Custom PC Builder
                </Link>
              </li>
            </ul>
          </div>

          {/* Useful Links Column */}
          <div>
            <div className="footer-col-title">Quick Links</div>
            <ul className="footer-links-list">
              <li>
                <Link href="/shop" className="footer-link">
                  Shop All Products
                </Link>
              </li>
              <li>
                <Link href="/account" className="footer-link">
                  My Account & Orders
                </Link>
              </li>
              <li>
                <Link href="/compare" className="footer-link">
                  Compare Specs
                </Link>
              </li>
              <li>
                <Link href="/services" className="footer-link">
                  Repairs & Upgrades
                </Link>
              </li>
              <li>
                <Link href="/warranty" className="footer-link">
                  Official Warranty Policy
                </Link>
              </li>
              <li>
                <Link href="/delivery" className="footer-link">
                  Island-Wide Delivery
                </Link>
              </li>
              <li>
                <Link href="/faq" className="footer-link">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="footer-link">
                  Privacy & Terms
                </Link>
              </li>
              <li>
                <Link href="/admin" className="footer-link" style={{ color: 'var(--accent-blue)', fontWeight: 600 }}>
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Store Location & Contact */}
          <div>
            <div className="footer-col-title">Flagship Showroom</div>
            <div className="footer-contact-item">
              <MapPin size={17} />
              <span>{STORE_INFO.address}</span>
            </div>
            <div className="footer-contact-item">
              <Phone size={17} />
              <a href={`tel:${STORE_INFO.phone}`} style={{ color: '#FFFFFF' }}>
                {STORE_INFO.phone}
              </a>
            </div>
            <div className="footer-contact-item">
              <Mail size={17} />
              <a href={`mailto:${STORE_INFO.email}`} style={{ color: '#FFFFFF' }}>
                {STORE_INFO.email}
              </a>
            </div>
            <div className="footer-contact-item">
              <Clock size={17} />
              <span>{STORE_INFO.hours}</span>
            </div>

            <div style={{ marginTop: '16px' }}>
              <a
                href="https://maps.google.com/?q=Galle+Road+Colombo+03"
                target="_blank"
                rel="noopener noreferrer"
                className="section-link"
                style={{ fontSize: '12px', padding: '6px 12px' }}
              >
                <span>Get Directions on Google Maps</span>
                <ArrowRight size={13} />
              </a>
            </div>
          </div>
        </div>

        {/* Payment Methods Badges Strip */}
        <div className="footer-payments-strip">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 600 }}>
            <CreditCard size={18} color="#2F6BFF" />
            <span>Accepted Payment & Installment Plans:</span>
          </div>

          <div className="payment-badges-list">
            <span className="payment-pill">VISA</span>
            <span className="payment-pill">Mastercard</span>
            <span className="payment-pill koko">KOKO (3X Installments)</span>
            <span className="payment-pill mintpay">Mintpay (Buy Now Pay Later)</span>
            <span className="payment-pill">Direct Bank Transfer</span>
            <span className="payment-pill">Cash on Delivery (COD)</span>
          </div>
        </div>

        {/* Footer Bottom Copyright */}
        <div className="footer-bottom">
          <div>
            © {new Date().getFullYear()} Brixo Computers (Pvt) Ltd. All Rights Reserved. Built for Performance.
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <Link href="/privacy" className="footer-link">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/warranty" className="footer-link">
              Warranty Terms
            </Link>
            <span>•</span>
            <Link href="/contact" className="footer-link">
              Site Map
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
