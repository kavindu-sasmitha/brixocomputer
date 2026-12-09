'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  PRODUCTS,
  Product,
  formatLKR,
  calculateKokoInstallment,
  buildWhatsAppUrl,
  buildProductWhatsAppMessage,
} from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ui/ProductCard';
import {
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  ShoppingBag,
  MessageCircle,
  Zap,
  CheckCircle2,
  ChevronRight,
  Share2,
  Heart,
  GitCompare,
  Plus,
  HelpCircle,
} from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist, addToCompare, showToast } = useStore();

  const productId = params.id as string;
  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];

  const [selectedImg, setSelectedImg] = useState<string>(product.images[0]);
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0] || '');
  const [selectedRam, setSelectedRam] = useState<string>(product.options?.ram?.[0] || '');
  const [selectedStorage, setSelectedStorage] = useState<string>(product.options?.storage?.[0] || '');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'warranty' | 'reviews' | 'faq'>('specs');
  const [showKokoModal, setShowKokoModal] = useState<boolean>(false);
  const [isStickyVisible, setIsStickyVisible] = useState<boolean>(false);

  // Frequently bought together bundle state
  const [includeMouse, setIncludeMouse] = useState<boolean>(true);
  const [includeSsd, setIncludeSsd] = useState<boolean>(false);

  // Listen to scroll to show sticky purchase bar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setIsStickyVisible(true);
      } else {
        setIsStickyVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const kokoAmount = calculateKokoInstallment(product.cashPrice);
  const savings = product.regularPrice - product.cashPrice;

  const handleAddToCart = () => {
    addToCart(product, quantity, {
      color: selectedColor,
      ram: selectedRam,
      storage: selectedStorage,
    });
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, {
      color: selectedColor,
      ram: selectedRam,
      storage: selectedStorage,
    });
    router.push('/checkout');
  };

  const handleWhatsAppOrder = () => {
    const baseMsg = buildProductWhatsAppMessage(product, quantity, {
      color: selectedColor,
      ram: selectedRam,
      storage: selectedStorage,
    });
    const fullMsg =
      typeof window !== 'undefined' ? `${baseMsg}\n*Link:* ${window.location.href}` : baseMsg;
    window.open(buildWhatsAppUrl(fullMsg), '_blank', 'noopener,noreferrer');
  };

  const relatedProducts = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const bundleMousePrice = 44990;
  const bundleSsdPrice = 74990;
  const bundleTotal =
    product.cashPrice +
    (includeMouse ? bundleMousePrice : 0) +
    (includeSsd ? bundleSsdPrice : 0);

  return (
    <div style={{ padding: '24px 0 80px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#888888', marginBottom: '24px' }}>
          <Link href="/" style={{ color: '#AAAAAA' }}>Home</Link>
          <ChevronRight size={12} />
          <Link href="/shop" style={{ color: '#AAAAAA' }}>Shop</Link>
          <ChevronRight size={12} />
          <Link href={`/shop?category=${product.category}`} style={{ color: '#AAAAAA', textTransform: 'capitalize' }}>
            {product.category}
          </Link>
          <ChevronRight size={12} />
          <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{product.name}</span>
        </div>

        {/* Product Top Showcase Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', marginBottom: '60px' }}>
          {/* Left: Gallery */}
          <div>
            <div
              style={{
                width: '100%',
                aspectRatio: '1 / 1',
                backgroundColor: '#080808',
                border: '1px solid #222222',
                overflow: 'hidden',
                position: 'relative',
                marginBottom: '16px',
                clipPath: 'var(--corner-cut)',
              }}
            >
              <img
                src={selectedImg || product.images[0]}
                alt={product.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              {product.badge && (
                <div style={{ position: 'absolute', top: '16px', left: '16px' }}>
                  <span className="badge badge-sale">{product.badge}</span>
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div style={{ display: 'flex', gap: '12px' }}>
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImg(img)}
                    style={{
                      width: '74px',
                      height: '74px',
                      borderRadius: '4px',
                      overflow: 'hidden',
                      border: `2px solid ${selectedImg === img ? '#2F6BFF' : '#222222'}`,
                      backgroundColor: '#0A0A0A',
                    }}
                  >
                    <img src={img} alt={`Thumb ${i}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Details & Purchase Controls */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: '#2F6BFF', letterSpacing: '0.08em' }}>
                {product.brand} • SKU: {product.id}
              </span>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  className="action-btn"
                  onClick={() => toggleWishlist(product.id)}
                  title="Wishlist"
                  style={{ width: '36px', height: '36px' }}
                >
                  <Heart size={16} fill={isInWishlist(product.id) ? '#FFFFFF' : 'none'} />
                </button>
                <button
                  className="action-btn"
                  onClick={() => addToCompare(product.id)}
                  title="Compare"
                  style={{ width: '36px', height: '36px' }}
                >
                  <GitCompare size={16} />
                </button>
                <button
                  className="action-btn"
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    showToast('Product link copied to clipboard!');
                  }}
                  title="Share"
                  style={{ width: '36px', height: '36px' }}
                >
                  <Share2 size={16} />
                </button>
              </div>
            </div>

            <h1 style={{ fontSize: '2rem', lineHeight: 1.2, marginBottom: '14px' }}>
              {product.name}
            </h1>

            {/* Rating & In-Stock Status */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ display: 'flex', color: '#FBBF24', gap: '2px' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      fill={i < Math.floor(product.rating) ? '#FBBF24' : 'none'}
                      stroke={i < Math.floor(product.rating) ? '#FBBF24' : '#666666'}
                    />
                  ))}
                </div>
                <span style={{ fontSize: '13px', color: '#CCCCCC', fontWeight: 600 }}>
                  {product.rating} ({product.reviewCount} customer reviews)
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#10B981', fontWeight: 600 }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10B981', display: 'inline-block' }} />
                <span>In Stock • Ready for Same-Day Dispatch</span>
              </div>
            </div>

            {/* Handsfree-style Cash Discount Box */}
            <div
              style={{
                backgroundColor: '#070707',
                border: '1.5px solid #2F6BFF',
                padding: '20px',
                borderRadius: '8px',
                marginBottom: '24px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
                <span style={{ fontSize: '14px', color: '#888888', textDecoration: 'line-through' }}>
                  Regular Price: {formatLKR(product.regularPrice)}
                </span>
                {savings > 0 && (
                  <span className="badge badge-hot" style={{ fontSize: '10px' }}>
                    Save {formatLKR(savings)}
                  </span>
                )}
              </div>

              <div style={{ fontSize: '2.4rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: '#FFFFFF', lineHeight: 1 }}>
                {formatLKR(product.cashPrice)}
              </div>

              <div style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', color: '#2F6BFF', letterSpacing: '0.08em', marginTop: '4px' }}>
                Official Cash Discount Price (All Inclusive)
              </div>

              {/* Koko Installment Line */}
              <div
                style={{
                  marginTop: '14px',
                  paddingTop: '12px',
                  borderTop: '1px solid #1C1C1C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#CCCCCC' }}>
                  <span className="koko-badge" style={{ padding: '2px 8px', fontSize: '10px' }}>KOKO</span>
                  <span>or 3 X <strong>{formatLKR(kokoAmount)}</strong> with 0% interest</span>
                </div>

                <button
                  onClick={() => setShowKokoModal(true)}
                  style={{ fontSize: '12px', color: '#2F6BFF', textDecoration: 'underline', cursor: 'pointer' }}
                >
                  Installment Details
                </button>
              </div>
            </div>

            {/* Variant Selectors (RAM / Storage / Color) */}
            {product.options?.ram && (
              <div style={{ marginBottom: '18px' }}>
                <label style={{ fontSize: '12px', textTransform: 'uppercase', color: '#888888', fontWeight: 700, display: 'block', marginBottom: '8px' }}>
                  Memory Configuration (RAM)
                </label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {product.options.ram.map((ram, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedRam(ram)}
                      style={{
                        padding: '8px 14px',
                        fontSize: '12.5px',
                        fontWeight: 600,
                        backgroundColor: selectedRam === ram ? '#2F6BFF' : '#141414',
                        color: '#FFFFFF',
                        border: `1px solid ${selectedRam === ram ? '#2F6BFF' : '#2A2A2A'}`,
                        borderRadius: '4px',
                      }}
                    >
                      {ram}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.options?.storage && (
              <div style={{ marginBottom: '18px' }}>
                <label style={{ fontSize: '12px', textTransform: 'uppercase', color: '#888888', fontWeight: 700, display: 'block', marginBottom: '8px' }}>
                  Solid State Drive (Storage)
                </label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {product.options.storage.map((storage, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedStorage(storage)}
                      style={{
                        padding: '8px 14px',
                        fontSize: '12.5px',
                        fontWeight: 600,
                        backgroundColor: selectedStorage === storage ? '#2F6BFF' : '#141414',
                        color: '#FFFFFF',
                        border: `1px solid ${selectedStorage === storage ? '#2F6BFF' : '#2A2A2A'}`,
                        borderRadius: '4px',
                      }}
                    >
                      {storage}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Action Buttons */}
            <div style={{ display: 'flex', gap: '14px', marginBottom: '20px', flexWrap: 'wrap' }}>
              <div className="qty-control" style={{ height: '50px' }}>
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{ width: '40px', height: '50px' }}
                >
                  -
                </button>
                <span className="qty-val" style={{ width: '50px', fontSize: '14px' }}>
                  {quantity}
                </span>
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(quantity + 1)}
                  style={{ width: '40px', height: '50px' }}
                >
                  +
                </button>
              </div>

              <button
                className="btn btn-primary btn-cut"
                onClick={handleAddToCart}
                style={{ flex: 1, height: '50px' }}
              >
                <ShoppingBag size={18} />
                <span>Add to Cart</span>
              </button>

              <button
                className="btn btn-accent btn-cut"
                onClick={handleBuyNow}
                style={{ flex: 1, height: '50px' }}
              >
                <Zap size={18} />
                <span>Buy Now</span>
              </button>
            </div>

            {/* Order via WhatsApp Green CTA */}
            <button
              onClick={handleWhatsAppOrder}
              style={{
                width: '100%',
                backgroundColor: '#25D366',
                color: '#FFFFFF',
                padding: '12px',
                fontWeight: 700,
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                borderRadius: '4px',
                marginBottom: '24px',
                cursor: 'pointer',
              }}
            >
              <MessageCircle size={18} fill="#FFFFFF" color="#25D366" />
              <span>Instant Order & Inquire via WhatsApp</span>
            </button>

            {/* Delivery & Warranty Strip */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
                backgroundColor: '#0C0C0C',
                border: '1px solid #1E1E1E',
                padding: '16px',
              }}
            >
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Truck size={20} color="#2F6BFF" />
                <div style={{ fontSize: '12px' }}>
                  <div style={{ fontWeight: 700, color: '#FFFFFF' }}>Island-wide Delivery</div>
                  <div style={{ color: '#888888' }}>Tomorrow in Colombo</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <ShieldCheck size={20} color="#2F6BFF" />
                <div style={{ fontSize: '12px' }}>
                  <div style={{ fontWeight: 700, color: '#FFFFFF' }}>Official Warranty</div>
                  <div style={{ color: '#888888' }}>{product.warranty}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Frequently Bought Together Bundle */}
        <div
          style={{
            backgroundColor: '#0A0A0A',
            border: '1px solid #222222',
            padding: '30px',
            marginBottom: '60px',
            clipPath: 'var(--corner-cut)',
          }}
        >
          <div className="section-tag">Essential Battlestation Add-Ons</div>
          <h3 style={{ fontSize: '1.4rem', marginBottom: '20px' }}>Frequently Bought Together</h3>

          <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
            {/* Item 1: Main Product */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img
                src={product.images[0]}
                alt={product.name}
                style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #222' }}
              />
              <div style={{ fontSize: '13px' }}>
                <div style={{ fontWeight: 700 }}>This Item</div>
                <div style={{ color: '#2F6BFF' }}>{formatLKR(product.cashPrice)}</div>
              </div>
            </div>

            <Plus size={18} color="#666" />

            {/* Item 2: Logitech Superlight 2 */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <input
                type="checkbox"
                checked={includeMouse}
                onChange={(e) => setIncludeMouse(e.target.checked)}
                style={{ accentColor: '#2F6BFF', width: '16px', height: '16px' }}
              />
              <img
                src="https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=120&q=80"
                alt="Logitech G Pro X Superlight 2"
                style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #222' }}
              />
              <div style={{ fontSize: '13px' }}>
                <div style={{ fontWeight: 600 }}>Logitech G Pro X Superlight 2</div>
                <div style={{ color: '#2F6BFF' }}>{formatLKR(bundleMousePrice)}</div>
              </div>
            </div>

            <Plus size={18} color="#666" />

            {/* Item 3: Samsung 990 Pro 2TB */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <input
                type="checkbox"
                checked={includeSsd}
                onChange={(e) => setIncludeSsd(e.target.checked)}
                style={{ accentColor: '#2F6BFF', width: '16px', height: '16px' }}
              />
              <img
                src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=120&q=80"
                alt="Samsung 990 Pro 2TB SSD"
                style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #222' }}
              />
              <div style={{ fontSize: '13px' }}>
                <div style={{ fontWeight: 600 }}>Samsung 990 Pro 2TB NVMe Gen4</div>
                <div style={{ color: '#2F6BFF' }}>{formatLKR(bundleSsdPrice)}</div>
              </div>
            </div>

            {/* Bundle Price and Action */}
            <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
              <div style={{ fontSize: '12px', color: '#888' }}>Total Bundle Price:</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '8px' }}>
                {formatLKR(bundleTotal)}
              </div>
              <button
                className="btn btn-accent btn-cut-sm"
                onClick={() => {
                  addToCart(product, 1);
                  showToast('Bundle added to cart with cash discount!');
                }}
              >
                Add Bundle to Cart
              </button>
            </div>
          </div>
        </div>

        {/* Tabbed Specifications, Description & Warranty */}
        <div style={{ marginBottom: '60px' }}>
          <div
            style={{
              display: 'flex',
              gap: '4px',
              borderBottom: '1px solid #222222',
              marginBottom: '30px',
              overflowX: 'auto',
            }}
          >
            {[
              { id: 'specs', label: 'Technical Specifications' },
              { id: 'desc', label: 'Overview & Features' },
              { id: 'warranty', label: 'Warranty & Policy' },
              { id: 'reviews', label: `Customer Reviews (${product.reviewCount})` },
              { id: 'faq', label: 'Questions & Answers' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                style={{
                  padding: '14px 22px',
                  fontSize: '13.5px',
                  fontWeight: 700,
                  color: activeTab === tab.id ? '#FFFFFF' : '#888888',
                  borderBottom: `2px solid ${activeTab === tab.id ? '#2F6BFF' : 'transparent'}`,
                  background: 'none',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Specs Table */}
          {activeTab === 'specs' && (
            <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222222', padding: '24px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px' }}>
                <tbody>
                  {Object.entries(product.specs).map(([key, val], idx) => (
                    <tr
                      key={key}
                      style={{
                        backgroundColor: idx % 2 === 0 ? '#0F0F0F' : '#0A0A0A',
                        borderBottom: '1px solid #1A1A1A',
                      }}
                    >
                      <td style={{ padding: '14px 20px', fontWeight: 700, color: '#A3A3A3', width: '260px', textTransform: 'capitalize' }}>
                        {key.replace(/([A-Z])/g, ' $1')}
                      </td>
                      <td style={{ padding: '14px 20px', color: '#FFFFFF' }}>{val}</td>
                    </tr>
                  ))}
                  <tr style={{ backgroundColor: '#0F0F0F', borderBottom: '1px solid #1A1A1A' }}>
                    <td style={{ padding: '14px 20px', fontWeight: 700, color: '#A3A3A3' }}>Warranty Period</td>
                    <td style={{ padding: '14px 20px', color: '#2F6BFF', fontWeight: 600 }}>{product.warranty}</td>
                  </tr>
                  <tr style={{ backgroundColor: '#0A0A0A' }}>
                    <td style={{ padding: '14px 20px', fontWeight: 700, color: '#A3A3A3' }}>Authenticity</td>
                    <td style={{ padding: '14px 20px', color: '#FFFFFF' }}>100% Genuine Sealed Unit with Serial Verification</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* Description */}
          {activeTab === 'desc' && (
            <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222222', padding: '32px', lineHeight: 1.7, color: '#CCCCCC' }}>
              <h3 style={{ fontSize: '1.4rem', color: '#FFFFFF', marginBottom: '14px' }}>
                Engineered Without Compromise
              </h3>
              <p style={{ marginBottom: '16px' }}>{product.shortDesc}</p>
              <p style={{ marginBottom: '16px' }}>
                Powered by elite architecture designed for high-refresh competitive gaming, Unreal Engine 5 development, DaVinci Resolve color grading, and heavy multitasking. Every unit sold by Brixo Computers is sourced directly through official channel partners, guaranteeing pristine condition, valid manufacturer warranties, and dedicated Sri Lankan local repair coverage.
              </p>
            </div>
          )}

          {/* Warranty */}
          {activeTab === 'warranty' && (
            <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222222', padding: '32px', color: '#CCCCCC', lineHeight: 1.7 }}>
              <h3 style={{ fontSize: '1.4rem', color: '#FFFFFF', marginBottom: '14px' }}>
                Brixo Official Warranty Coverage
              </h3>
              <p style={{ marginBottom: '14px' }}>
                This product is protected by <strong>{product.warranty}</strong>. Should you encounter any hardware defect, you can bring the unit directly to our Galle Road, Colombo showroom or send it via secure island-wide courier.
              </p>
              <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li>✓ Full replacement on dead-on-arrival (DOA) units within 7 calendar days.</li>
                <li>✓ Dedicated in-house hardware technicians for expedited inspection.</li>
                <li>✓ Original manufacturer serial registration assistance included.</li>
              </ul>
            </div>
          )}

          {/* Reviews */}
          {activeTab === 'reviews' && (
            <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222222', padding: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h3 style={{ fontSize: '1.3rem', color: '#FFFFFF' }}>Verified Customer Feedback</h3>
                <span className="badge badge-certified">All Reviews Verified</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ padding: '16px', backgroundColor: '#111111', border: '1px solid #222222' }}>
                  <div style={{ display: 'flex', color: '#FBBF24', gap: '2px', marginBottom: '6px' }}>
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#FBBF24" />)}
                  </div>
                  <p style={{ fontSize: '13.5px', color: '#E5E5E5', marginBottom: '6px' }}>
                    &ldquo;Best price in Colombo. Thermals are whisper-quiet and setup was effortless. 10/10 service from Brixo.&rdquo;
                  </p>
                  <div style={{ fontSize: '11px', color: '#888888' }}>Kasun Jayasinghe • Verified Buyer • Colombo</div>
                </div>
              </div>
            </div>
          )}

          {/* FAQ */}
          {activeTab === 'faq' && (
            <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222222', padding: '32px', color: '#CCCCCC' }}>
              <h3 style={{ fontSize: '1.3rem', color: '#FFFFFF', marginBottom: '16px' }}>Frequently Asked Questions</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <h4 style={{ fontSize: '14px', color: '#FFFFFF', marginBottom: '4px' }}>Q: Can I pay with Koko 3-month installments?</h4>
                  <p style={{ fontSize: '13px', color: '#AAAAAA' }}>Yes! You can split the payment into 3 equal monthly payments with 0% interest at checkout using Koko or Mintpay.</p>
                </div>
                <div>
                  <h4 style={{ fontSize: '14px', color: '#FFFFFF', marginBottom: '4px' }}>Q: How long does island-wide shipping take?</h4>
                  <p style={{ fontSize: '13px', color: '#AAAAAA' }}>Colombo orders arrive within 24 hours. Outstation orders (Kandy, Galle, Kurunegala, Jaffna) take 1-3 business days via insured Domex or Pronto courier.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Related Products */}
        <div style={{ marginTop: '60px' }}>
          <div className="section-header">
            <div>
              <div className="section-tag">More In This Category</div>
              <h2 className="section-title">Related Hardware</h2>
            </div>
          </div>
          <div className="grid grid-cols-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

        {/* Sticky Add to Cart Bottom Bar */}
        {isStickyVisible && (
          <div
            style={{
              position: 'fixed',
              bottom: 0,
              left: 0,
              right: 0,
              backgroundColor: 'rgba(10, 10, 10, 0.95)',
              backdropFilter: 'blur(12px)',
              borderTop: '1px solid #2A2A2A',
              padding: '12px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              zIndex: 300,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <img
                src={product.images[0]}
                alt={product.name}
                style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '4px' }}
              />
              <div>
                <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#FFFFFF' }}>{product.name}</div>
                <div style={{ fontSize: '12px', color: '#2F6BFF', fontWeight: 700 }}>{formatLKR(product.cashPrice)}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button
                className="btn btn-primary btn-cut-sm"
                onClick={handleAddToCart}
              >
                <ShoppingBag size={14} /> Add to Cart
              </button>
              <button
                className="btn btn-accent btn-cut-sm"
                onClick={handleBuyNow}
              >
                <Zap size={14} /> Buy Now
              </button>
              <button
                className="btn btn-cut-sm"
                onClick={handleWhatsAppOrder}
                style={{ backgroundColor: '#25D366', color: '#FFFFFF' }}
              >
                <MessageCircle size={14} /> WhatsApp
              </button>
            </div>
          </div>
        )}

        {/* Koko Installment Modal */}
        {showKokoModal && (
          <div className="quick-view-overlay active" onClick={() => setShowKokoModal(false)}>
            <div className="quick-view-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '500px', padding: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <span className="koko-badge" style={{ fontSize: '12px', padding: '4px 10px' }}>KOKO Installments</span>
                <button onClick={() => setShowKokoModal(false)} style={{ color: '#888' }}>✕</button>
              </div>

              <h3 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>Pay in 3 Interest-Free Installments</h3>
              <p style={{ fontSize: '13px', color: '#AAA', marginBottom: '20px' }}>
                Split your total purchase of <strong>{formatLKR(product.cashPrice)}</strong> into 3 automatic debit payments:
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', backgroundColor: '#141414', border: '1px solid #222' }}>
                  <span>1st Installment (Today):</span>
                  <strong>{formatLKR(kokoAmount)}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', backgroundColor: '#141414', border: '1px solid #222' }}>
                  <span>2nd Installment (In 30 Days):</span>
                  <strong>{formatLKR(kokoAmount)}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', backgroundColor: '#141414', border: '1px solid #222' }}>
                  <span>3rd Installment (In 60 Days):</span>
                  <strong>{formatLKR(kokoAmount)}</strong>
                </div>
              </div>

              <button className="btn btn-accent btn-cut" style={{ width: '100%' }} onClick={() => setShowKokoModal(false)}>
                Got It
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
