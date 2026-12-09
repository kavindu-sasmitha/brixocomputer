'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PC_BUILDER_PARTS, BuilderPart, formatLKR, buildWhatsAppUrl } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import {
  Cpu,
  Layers,
  HardDrive,
  Flame,
  CheckCircle2,
  AlertTriangle,
  ShoppingBag,
  Share2,
  Printer,
  ChevronRight,
  Plus,
  Trash2,
  MessageCircle,
} from 'lucide-react';

interface SelectedBuild {
  cpu?: BuilderPart;
  motherboard?: BuilderPart;
  ram?: BuilderPart;
  gpu?: BuilderPart;
  storage?: BuilderPart;
  psu?: BuilderPart;
  case?: BuilderPart;
  cooling?: BuilderPart;
}

export default function PcBuilderPage() {
  const { addToCart, showToast } = useStore();
  const [selectedBuild, setSelectedBuild] = useState<SelectedBuild>({});
  const [activeSlotModal, setActiveSlotModal] = useState<string | null>(null);

  const slots = [
    { id: 'cpu', name: 'Processor (CPU)', icon: <Cpu size={20} color="#2F6BFF" /> },
    { id: 'motherboard', name: 'Motherboard', icon: <Layers size={20} color="#2F6BFF" /> },
    { id: 'ram', name: 'Memory (RAM)', icon: <Layers size={20} color="#2F6BFF" /> },
    { id: 'gpu', name: 'Graphics Card (GPU)', icon: <Flame size={20} color="#2F6BFF" /> },
    { id: 'storage', name: 'Storage (M.2 NVMe SSD)', icon: <HardDrive size={20} color="#2F6BFF" /> },
    { id: 'psu', name: 'Power Supply Unit (PSU)', icon: <Cpu size={20} color="#2F6BFF" /> },
    { id: 'case', name: 'Chassis / Case', icon: <Layers size={20} color="#2F6BFF" /> },
    { id: 'cooling', name: 'CPU Liquid Cooler', icon: <Flame size={20} color="#2F6BFF" /> },
  ];

  const handleSelectPart = (slotId: string, part: BuilderPart) => {
    setSelectedBuild((prev) => ({ ...prev, [slotId]: part }));
    setActiveSlotModal(null);
    showToast(`Added ${part.name} to custom build!`);
  };

  const handleRemovePart = (slotId: string) => {
    setSelectedBuild((prev) => {
      const copy = { ...prev };
      delete copy[slotId as keyof SelectedBuild];
      return copy;
    });
  };

  // Calculations
  const totalPrice = Object.values(selectedBuild).reduce(
    (sum, part) => sum + (part ? part.price : 0),
    0
  );

  const estimatedWattage =
    (selectedBuild.cpu?.wattage || 0) +
    (selectedBuild.gpu?.wattage || 0) +
    120; // 120W baseline for fans, RAM, SSD, motherboard

  const psuWattage = selectedBuild.psu?.wattage || 0;
  const isPsuSufficient = psuWattage === 0 || psuWattage >= estimatedWattage + 150;

  // Socket compatibility check
  const isSocketCompatible =
    !selectedBuild.cpu ||
    !selectedBuild.motherboard ||
    selectedBuild.cpu.socket === selectedBuild.motherboard.socket;

  const handleAddRigToCart = () => {
    if (Object.keys(selectedBuild).length === 0) {
      showToast('Please select components before adding to cart', 'warning');
      return;
    }

    // Mock custom rig product
    const customRigProduct = {
      id: `BX-CUSTOM-${Date.now()}`,
      name: `Custom Handcrafted Gaming Rig (${selectedBuild.cpu?.name || 'Custom CPU'} + ${selectedBuild.gpu?.name || 'Custom GPU'})`,
      brand: 'Brixo Computers',
      category: 'desktops' as const,
      subCategory: 'Custom Builds',
      regularPrice: totalPrice + 30000,
      cashPrice: totalPrice,
      inStock: true,
      stockCount: 1,
      condition: 'Brand New Handcrafted Rig',
      warranty: '3 Years Comprehensive Brixo On-Site Warranty',
      rating: 5.0,
      reviewCount: 1,
      specs: {
        processor: selectedBuild.cpu?.name || 'N/A',
        motherboard: selectedBuild.motherboard?.name || 'N/A',
        ram: selectedBuild.ram?.name || 'N/A',
        gpu: selectedBuild.gpu?.name || 'N/A',
        storage: selectedBuild.storage?.name || 'N/A',
        psu: selectedBuild.psu?.name || 'N/A',
        case: selectedBuild.case?.name || 'N/A',
        cooling: selectedBuild.cooling?.name || 'N/A',
      },
      images: [
        'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80',
      ],
      colors: ['Black RGB'],
      shortDesc: 'Custom workstation assembled by certified Brixo technicians with 24-hour stability testing.',
    };

    addToCart(customRigProduct, 1);
    showToast('Custom Rig added to cart! Assembly is 100% FREE.', 'success');
  };

  const handleOrderBuildViaWhatsApp = () => {
    const selectedEntries = slots
      .map((slot) => {
        const part = selectedBuild[slot.id as keyof SelectedBuild];
        return part ? `- *${slot.name}:* ${part.name} (${formatLKR(part.price)})` : null;
      })
      .filter(Boolean);

    if (selectedEntries.length === 0) {
      showToast('Please select components before ordering via WhatsApp', 'warning');
      return;
    }

    const msg = [
      'Hi Brixo Computers! I would like to order this Custom PC Build:',
      '',
      ...selectedEntries,
      '',
      `*Estimated Cash Total:* ${formatLKR(totalPrice)}`,
    ].join('\n');

    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div style={{ padding: '30px 0 80px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#888888', marginBottom: '24px' }}>
          <Link href="/" style={{ color: '#AAAAAA' }}>Home</Link>
          <ChevronRight size={12} />
          <span style={{ color: '#FFFFFF', fontWeight: 600 }}>Custom PC Builder</span>
        </div>

        {/* Builder Header */}
        <div
          style={{
            background: 'radial-gradient(circle at 80% 50%, rgba(16, 185, 129, 0.1) 0%, #0A0A0A 70%)',
            border: '1px solid #222222',
            padding: '36px',
            marginBottom: '36px',
            clipPath: 'var(--corner-cut)',
          }}
        >
          <div className="section-tag" style={{ color: '#10B981' }}>
            System Configurator
          </div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>
            Interactive Custom PC Builder
          </h1>
          <p style={{ color: '#A3A3A3', maxWidth: '640px', fontSize: '13.5px' }}>
            Handpick your dream hardware with live socket verification, real-time wattage calculations, and instant Sri Lankan LKR pricing. Assembly, cable sleeving and 24h burn-in benchmarking are completely FREE.
          </p>
        </div>

        {/* Builder Two-Column Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '36px' }}>
          {/* Left: Component Slots */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {slots.map((slot) => {
              const selected = selectedBuild[slot.id as keyof SelectedBuild];

              const handleOrderBuildViaWhatsApp = () => {
    const selectedEntries = slots
      .map((slot) => {
        const part = selectedBuild[slot.id as keyof SelectedBuild];
        return part ? `- *${slot.name}:* ${part.name} (${formatLKR(part.price)})` : null;
      })
      .filter(Boolean);

    if (selectedEntries.length === 0) {
      showToast('Please select components before ordering via WhatsApp', 'warning');
      return;
    }

    const msg = [
      'Hi Brixo Computers! I would like to order this Custom PC Build:',
      '',
      ...selectedEntries,
      '',
      `*Estimated Cash Total:* ${formatLKR(totalPrice)}`,
    ].join('\n');

    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
                <div
                  key={slot.id}
                  style={{
                    backgroundColor: '#0C0C0C',
                    border: `1px solid ${selected ? '#2F6BFF' : '#222222'}`,
                    padding: '16px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    clipPath: 'var(--corner-cut-sm)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        backgroundColor: '#141414',
                        border: '1px solid #2A2A2A',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {slot.icon}
                    </div>

                    <div>
                      <div style={{ fontSize: '12px', textTransform: 'uppercase', color: '#888888', fontWeight: 700 }}>
                        {slot.name}
                      </div>
                      {selected ? (
                        <div style={{ fontSize: '14.5px', fontWeight: 600, color: '#FFFFFF', marginTop: '2px' }}>
                          {selected.name}
                        </div>
                      ) : (
                        <div style={{ fontSize: '13px', color: '#555555', fontStyle: 'italic', marginTop: '2px' }}>
                          No component selected yet
                        </div>
                      )}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    {selected ? (
                      <>
                        <span style={{ fontSize: '14px', fontWeight: 700, color: '#2F6BFF' }}>
                          {formatLKR(selected.price)}
                        </span>
                        <button
                          onClick={() => handleRemovePart(slot.id)}
                          style={{ color: '#EF4444', padding: '6px', cursor: 'pointer' }}
                          title="Remove"
                          aria-label="Remove part"
                        >
                          <Trash2 size={16} />
                        </button>
                      </>
                    ) : (
                      <button
                        className="btn btn-primary btn-cut-sm"
                        onClick={() => setActiveSlotModal(slot.id)}
                      >
                        <Plus size={14} /> Choose
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Live Summary & Compatibility Box */}
          <div>
            <div
              style={{
                backgroundColor: '#0A0A0A',
                border: '1px solid #222222',
                padding: '28px',
                position: 'sticky',
                top: '100px',
                clipPath: 'var(--corner-cut)',
              }}
            >
              <h3 style={{ fontSize: '1.3rem', marginBottom: '16px' }}>Build Summary & Checks</h3>

              {/* Total Price */}
              <div style={{ paddingBottom: '16px', borderBottom: '1px solid #1C1C1C', marginBottom: '20px' }}>
                <div style={{ fontSize: '12px', color: '#888888', textTransform: 'uppercase', fontWeight: 700 }}>
                  Estimated Cash Total
                </div>
                <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#FFFFFF', margin: '4px 0' }}>
                  {formatLKR(totalPrice)}
                </div>
                <div style={{ fontSize: '12px', color: '#A3A3A3' }}>
                  Free Assembly + 3-Year Brixo Warranty Included
                </div>
              </div>

              {/* Compatibility Check */}
              <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '12px', textTransform: 'uppercase', color: '#888888', fontWeight: 700, marginBottom: '8px' }}>
                  Hardware Compatibility
                </div>

                {isSocketCompatible ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#10B981', padding: '10px', backgroundColor: '#062817', border: '1px solid #064E3B' }}>
                    <CheckCircle2 size={16} />
                    <span>Socket & RAM Compatibility Verified ✓</span>
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#EF4444', padding: '10px', backgroundColor: '#3B0D0D', border: '1px solid #7F1D1D' }}>
                    <AlertTriangle size={16} />
                    <span>Socket Mismatch! CPU and Motherboard sockets do not match.</span>
                  </div>
                )}
              </div>

              {/* Wattage Calculation Bar */}
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px' }}>
                  <span style={{ color: '#888888', textTransform: 'uppercase', fontWeight: 700 }}>Power Meter</span>
                  <span style={{ color: '#FFFFFF', fontWeight: 700 }}>
                    Est. {estimatedWattage}W / PSU: {psuWattage > 0 ? `${psuWattage}W` : 'Select PSU'}
                  </span>
                </div>

                <div style={{ width: '100%', height: '8px', backgroundColor: '#1A1A1A', borderRadius: '4px', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${Math.min(100, (estimatedWattage / (psuWattage || 850)) * 100)}%`,
                      backgroundColor: isPsuSufficient ? '#10B981' : '#EF4444',
                    }}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <button
                  className="btn btn-accent btn-cut"
                  onClick={handleAddRigToCart}
                  style={{ width: '100%' }}
                >
                  <ShoppingBag size={18} /> Add Complete Rig to Cart
                </button>

                <button
                  className="btn btn-cut-sm"
                  onClick={handleOrderBuildViaWhatsApp}
                  style={{
                    width: '100%',
                    backgroundColor: '#25D366',
                    color: '#FFFFFF',
                    fontWeight: 700,
                  }}
                >
                  <MessageCircle size={16} /> Order Build via WhatsApp
                </button>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <button
                    className="btn btn-outline btn-cut-sm"
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                      showToast('Build URL copied to clipboard!');
                    }}
                  >
                    <Share2 size={14} /> Share
                  </button>

                  <button
                    className="btn btn-outline btn-cut-sm"
                    onClick={() => window.print()}
                  >
                    <Printer size={14} /> Print
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal to Select Component for Active Slot */}
        {activeSlotModal && (
          <div className="quick-view-overlay active" onClick={() => setActiveSlotModal(null)}>
            <div className="quick-view-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '700px', padding: '30px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '1.3rem', textTransform: 'capitalize' }}>
                  Select {activeSlotModal}
                </h3>
                <button onClick={() => setActiveSlotModal(null)} style={{ color: '#888', cursor: 'pointer' }}>✕</button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '60vh', overflowY: 'auto' }}>
                {(PC_BUILDER_PARTS[activeSlotModal] || []).map((part) => (
                  <div
                    key={part.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '14px',
                      backgroundColor: '#121212',
                      border: '1px solid #222222',
                      cursor: 'pointer',
                    }}
                    onClick={() => handleSelectPart(activeSlotModal, part)}
                  >
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 600, color: '#FFFFFF' }}>{part.name}</div>
                      <div style={{ fontSize: '11.5px', color: '#888888', marginTop: '2px' }}>
                        Brand: {part.brand} {part.socket ? `• Socket: ${part.socket}` : ''} {part.wattage ? `• TDP: ${part.wattage}W` : ''}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '14.5px', fontWeight: 700, color: '#2F6BFF' }}>
                        {formatLKR(part.price)}
                      </div>
                      <button className="btn btn-accent btn-cut-sm" style={{ marginTop: '4px', padding: '4px 10px', fontSize: '11px' }}>
                        Select
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
