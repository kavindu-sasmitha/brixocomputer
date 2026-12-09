'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '@/data/products';

export function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hi Brixo Computers! I would like to inquire about laptops / custom PC builds / availability.'
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      aria-label="Chat with Brixo Computers on WhatsApp"
    >
      <div className="floating-whatsapp-pulse" />
      <MessageCircle size={20} fill="#FFFFFF" color="#25D366" />
      <span>Let&apos;s Chat!</span>
    </a>
  );
}
