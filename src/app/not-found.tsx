import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '60px 24px',
      }}
    >
      <div style={{ maxWidth: '540px' }}>
        {/* Geometric Mark */}
        <div style={{ width: '88px', height: '88px', margin: '0 auto 24px' }}>
          <img
            src="/images/logo.png"
            alt="Brixo Computers Mark"
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        </div>

        <div style={{ fontSize: '4.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: '#2F6BFF', lineHeight: 1 }}>
          404
        </div>

        <h1 style={{ fontSize: '2rem', margin: '14px 0 10px' }}>Page Not Found</h1>
        <p style={{ color: '#888888', fontSize: '14px', lineHeight: 1.6, marginBottom: '32px' }}>
          The hardware component or page you are searching for does not exist or may have been relocated in our inventory.
        </p>

        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center' }}>
          <Link href="/" className="btn btn-primary btn-cut">
            <Home size={16} /> Return to Homepage
          </Link>
          <Link href="/shop" className="btn btn-accent btn-cut">
            <Search size={16} /> Browse Shop
          </Link>
        </div>
      </div>
    </div>
  );
}
