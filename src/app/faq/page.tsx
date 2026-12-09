'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronRight, HelpCircle } from 'lucide-react';

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does the "Cash Discount Price" work?',
      a: 'The Cash Discount Price is a special reduced rate offered when paying via Direct Bank Transfer, Cash on Delivery, or immediate debit card settlement. It gives you the best direct hardware pricing in Sri Lanka with zero hidden fees.',
    },
    {
      q: 'How do Koko & Mintpay 3X installments work?',
      a: 'With Koko and Mintpay, you split the purchase amount into 3 equal monthly debit card installments with 0% interest. You pay the first installment at checkout, and the machine is dispatched immediately without waiting!',
    },
    {
      q: 'Are your products brand new with official international warranty?',
      a: 'Yes, 100%. All laptops, GPUs, processors, and monitors are sealed, authentic units sourced from authorized regional distributors. We register your serial numbers directly with ASUS, Apple, Lenovo, and MSI.',
    },
    {
      q: 'Can Brixo build and customize a custom PC rig for me?',
      a: 'Absolutely! You can use our interactive step-by-step PC Builder on the website or message us on WhatsApp. We provide FREE assembly, custom cable routing, BIOS memory tuning (XMP/EXPO), and 24-hour stability burn-in tests.',
    },
    {
      q: 'What is the condition of your "Certified Pre-Owned" laptops?',
      a: 'Brixo Certified Pre-Owned laptops are Grade A/A+ devices inspected across 42 hardware checkpoints. They feature 90%+ battery health, zero functional flaws, and come with a 6-month written hardware warranty plus a 1-month replacement guarantee.',
    },
    {
      q: 'How quickly will I receive my order outside Colombo?',
      a: 'Deliveries to Kandy, Galle, Kurunegala, Negombo, and other outstation cities take 24-48 business hours via insured Domex or Pronto courier partners with live tracking.',
    },
  ];

  return (
    <div style={{ padding: '30px 0 80px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#888888', marginBottom: '24px' }}>
          <Link href="/" style={{ color: '#AAAAAA' }}>Home</Link>
          <ChevronRight size={12} />
          <span style={{ color: '#FFFFFF', fontWeight: 600 }}>Frequently Asked Questions</span>
        </div>

        <div
          style={{
            background: 'radial-gradient(circle at 80% 50%, rgba(47, 107, 255, 0.15) 0%, #0A0A0A 70%)',
            border: '1px solid #222222',
            padding: '40px',
            marginBottom: '40px',
            clipPath: 'var(--corner-cut)',
          }}
        >
          <div className="section-tag">Knowledge Base</div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>
            Frequently Asked Questions
          </h1>
          <p style={{ color: '#A3A3A3', maxWidth: '640px', fontSize: '13.5px' }}>
            Answers to common questions regarding Sri Lanka shipping, Koko installment plans, warranty claims, and custom PC builds.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '860px', margin: '0 auto' }}>
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                style={{
                  backgroundColor: '#0A0A0A',
                  border: `1px solid ${isOpen ? '#2F6BFF' : '#222222'}`,
                  clipPath: 'var(--corner-cut-sm)',
                  transition: 'all 0.2s ease',
                }}
              >
                <div
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  style={{
                    padding: '18px 24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: '15px',
                  }}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={18}
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease',
                      color: isOpen ? '#2F6BFF' : '#888888',
                    }}
                  />
                </div>

                {isOpen && (
                  <div
                    style={{
                      padding: '0 24px 20px',
                      color: '#A3A3A3',
                      fontSize: '13.5px',
                      lineHeight: 1.65,
                      borderTop: '1px solid #161616',
                      paddingTop: '16px',
                    }}
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
