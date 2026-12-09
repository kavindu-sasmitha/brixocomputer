import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div style={{ padding: '30px 0 80px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#888888', marginBottom: '24px' }}>
          <Link href="/" style={{ color: '#AAAAAA' }}>Home</Link>
          <ChevronRight size={12} />
          <span style={{ color: '#FFFFFF', fontWeight: 600 }}>Privacy Policy & Terms</span>
        </div>

        <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222222', padding: '40px', lineHeight: 1.7, color: '#CCCCCC', clipPath: 'var(--corner-cut)' }}>
          <h1 style={{ fontSize: '2.2rem', color: '#FFFFFF', marginBottom: '16px' }}>Privacy Policy & Terms of Service</h1>
          <p style={{ fontSize: '12px', color: '#888888', marginBottom: '24px' }}>Last updated: October 2026</p>

          <h3 style={{ color: '#FFFFFF', fontSize: '1.25rem', marginTop: '20px', marginBottom: '8px' }}>1. Customer Data Privacy</h3>
          <p>
            Brixo Computers (Pvt) Ltd values your privacy. Any customer details gathered during checkout (including names, shipping addresses, phone numbers, and email addresses) are strictly used for delivery fulfillment, warranty tracking, and order updates. We do not sell or share customer personal information with external third parties.
          </p>

          <h3 style={{ color: '#FFFFFF', fontSize: '1.25rem', marginTop: '20px', marginBottom: '8px' }}>2. Payment Processing Security</h3>
          <p>
            All electronic card transactions are processed securely through certified PCI-DSS compliant payment gateways (PayHere, Koko, Mintpay) with 256-bit encryption. Brixo Computers does not store full credit card numbers or CVV codes on our servers.
          </p>

          <h3 style={{ color: '#FFFFFF', fontSize: '1.25rem', marginTop: '20px', marginBottom: '8px' }}>3. Warranty & Serial Identification</h3>
          <p>
            Hardware serial numbers are logged into the Brixo warranty ledger upon dispatch to assist with manufacturer warranty verification and repair servicing.
          </p>
        </div>
      </div>
    </div>
  );
}
