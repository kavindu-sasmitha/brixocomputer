'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { CATEGORIES, STORE_INFO } from '@/data/products';
import { X, ChevronDown, ChevronRight, Phone, MapPin, Wrench, Cpu } from 'lucide-react';

export function MobileDrawer() {
  const { isMobileDrawerOpen, setIsMobileDrawerOpen } = useStore();
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  if (!isMobileDrawerOpen) return null;

  const toggleAccordion = (catId: string) => {
    setOpenAccordion(openAccordion === catId ? null : catId);
  };

  const handleLinkClick = () => {
    setIsMobileDrawerOpen(false);
  };

  return (
    <>
      <div
        className={`mobile-drawer-overlay ${isMobileDrawerOpen ? 'active' : ''}`}
        onClick={() => setIsMobileDrawerOpen(false)}
      />

      <div className={`mobile-drawer ${isMobileDrawerOpen ? 'active' : ''}`}>
        <div className="mobile-drawer-header">
          <Link href="/" className="brand-logo" onClick={handleLinkClick}>
            <img
              src="/images/logo.png"
              alt="Brixo Logo"
              className="brand-mark-img"
              style={{ width: '36px', height: '36px' }}
            />
            <div className="brand-text">
              <span className="brand-name" style={{ fontSize: '1.15rem' }}>BRIXO</span>
              <span className="brand-tagline">Power Your Performance</span>
            </div>
          </Link>
          <button
            onClick={() => setIsMobileDrawerOpen(false)}
            style={{ color: '#FFFFFF', padding: '6px' }}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mobile-drawer-body">
          <ul className="mobile-nav-list">
            <li className="mobile-nav-item">
              <Link href="/" className="mobile-nav-link" onClick={handleLinkClick}>
                Home
              </Link>
            </li>

            {/* Category accordions */}
            {CATEGORIES.map((cat) => (
              <li key={cat.id} className="mobile-nav-item">
                <div
                  className="mobile-nav-link"
                  onClick={() => toggleAccordion(cat.id)}
                  style={{ cursor: 'pointer' }}
                >
                  <span>{cat.name}</span>
                  {openAccordion === cat.id ? (
                    <ChevronDown size={16} />
                  ) : (
                    <ChevronRight size={16} />
                  )}
                </div>

                <div
                  className={`mobile-accordion-content ${
                    openAccordion === cat.id ? 'open' : ''
                  }`}
                >
                  <Link
                    href={`/shop?category=${cat.id}`}
                    className="mobile-sublink"
                    onClick={handleLinkClick}
                    style={{ color: '#2F6BFF', fontWeight: 600 }}
                  >
                    View All {cat.name} ({cat.count})
                  </Link>
                  <Link
                    href={`/shop?category=${cat.id}&filter=new`}
                    className="mobile-sublink"
                    onClick={handleLinkClick}
                  >
                    New Arrivals
                  </Link>
                  <Link
                    href={`/shop?category=${cat.id}&filter=deals`}
                    className="mobile-sublink"
                    onClick={handleLinkClick}
                  >
                    Cash Deals & Discounts
                  </Link>
                </div>
              </li>
            ))}

            <li className="mobile-nav-item">
              <Link
                href="/pc-builder"
                className="mobile-nav-link"
                onClick={handleLinkClick}
                style={{ color: '#10B981' }}
              >
                <span>⚡ Custom PC Builder</span>
                <span className="nav-badge-pill" style={{ backgroundColor: '#10B981' }}>New</span>
              </Link>
            </li>

            <li className="mobile-nav-item">
              <Link
                href="/services"
                className="mobile-nav-link"
                onClick={handleLinkClick}
              >
                Repairs & Upgrades
              </Link>
            </li>

            <li className="mobile-nav-item">
              <Link
                href="/account"
                className="mobile-nav-link"
                onClick={handleLinkClick}
              >
                My Account & Orders
              </Link>
            </li>

            <li className="mobile-nav-item">
              <Link
                href="/contact"
                className="mobile-nav-link"
                onClick={handleLinkClick}
              >
                Contact & Showroom
              </Link>
            </li>
          </ul>

          {/* Quick Contact Card */}
          <div
            style={{
              marginTop: '30px',
              padding: '16px',
              backgroundColor: '#111111',
              borderRadius: '6px',
              border: '1px solid #222222',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Phone size={15} color="#2F6BFF" />
              <a href={`tel:${STORE_INFO.phone}`} style={{ fontSize: '13px', fontWeight: 600 }}>
                {STORE_INFO.phone}
              </a>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '12px', color: '#888888' }}>
              <MapPin size={15} color="#2F6BFF" style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{STORE_INFO.address}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
