'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '@/context/StoreContext';
import { formatLKR, STORE_INFO } from '@/data/products';
import { MegaMenu } from './MegaMenu';
import {
  Search,
  Heart,
  GitCompare,
  ShoppingBag,
  User,
  Menu,
  Sun,
  Moon,
  Truck,
  ShieldCheck,
  CreditCard,
  ChevronDown
} from 'lucide-react';

export function Header() {
  const {
    cartCount,
    cartTotal,
    wishlist,
    compareList,
    setIsCartOpen,
    setIsSearchOpen,
    setIsMobileDrawerOpen,
    theme,
    toggleTheme,
  } = useStore();

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="top-bar">
        <div className="container">
          <div className="top-bar-inner">
            <div className="top-bar-ticker">
              <span className="ticker-item">
                <Truck size={13} />
                <span>Island-wide Fast Delivery</span>
              </span>
              <span className="ticker-separator">|</span>
              <span className="ticker-item">
                <ShieldCheck size={13} />
                <span>100% Genuine with Official Warranty</span>
              </span>
              <span className="ticker-separator">|</span>
              <span className="ticker-item">
                <CreditCard size={13} />
                <span>Koko & Mintpay 3X Installments Available</span>
              </span>
            </div>

            <div className="top-bar-actions">
              <a href={`tel:${STORE_INFO.phone}`} className="top-bar-link">
                Hotline: {STORE_INFO.phone}
              </a>
              <Link href="/contact" className="top-bar-link">
                Colombo Showroom
              </Link>
              <Link href="/admin" className="top-bar-link" style={{ color: 'var(--accent-blue)', fontWeight: 600 }}>
                Admin Portal
              </Link>
              <button
                className="theme-toggle-btn"
                onClick={toggleTheme}
                title="Toggle Dark/Light Mode"
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? <Sun size={12} /> : <Moon size={12} />}
                <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <header className="main-header">
        <div className="container">
          <div className="header-inner">
            {/* Hamburger Button for Mobile */}
            <button
              className="hamburger-btn"
              onClick={() => setIsMobileDrawerOpen(true)}
              aria-label="Open Navigation Menu"
            >
              <Menu size={22} />
            </button>

            {/* Brand Logo with exact attached mark */}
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

            {/* Main Navigation with Mega Menus */}
            <nav className="main-nav" aria-label="Main Navigation">
              <ul className="nav-list">
                <li className="nav-item">
                  <Link href="/shop?category=laptops" className="nav-link">
                    Laptops <ChevronDown size={13} />
                  </Link>
                  <MegaMenu category="laptops" />
                </li>

                <li className="nav-item">
                  <Link href="/shop?category=desktops" className="nav-link">
                    Desktops <ChevronDown size={13} />
                  </Link>
                  <MegaMenu category="desktops" />
                </li>

                <li className="nav-item">
                  <Link href="/shop?category=components" className="nav-link">
                    Components <ChevronDown size={13} />
                  </Link>
                  <MegaMenu category="components" />
                </li>

                <li className="nav-item">
                  <Link href="/shop?category=monitors" className="nav-link">
                    Monitors
                  </Link>
                </li>

                <li className="nav-item">
                  <Link href="/shop?category=peripherals" className="nav-link">
                    Peripherals
                  </Link>
                </li>

                <li className="nav-item">
                  <Link href="/shop?category=pre-owned" className="nav-link">
                    Pre-Owned <span className="nav-badge-pill">Certified</span>
                  </Link>
                </li>

                <li className="nav-item">
                  <Link href="/pc-builder" className="nav-link">
                    PC Builder <span className="nav-badge-pill" style={{ backgroundColor: '#10B981' }}>New</span>
                  </Link>
                </li>

                <li className="nav-item">
                  <Link href="/services" className="nav-link">
                    Services
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Header Action Buttons */}
            <div className="header-actions">
              {/* Search Trigger */}
              <button
                className="action-btn"
                onClick={() => setIsSearchOpen(true)}
                title="Search Products"
                aria-label="Search"
              >
                <Search size={19} />
              </button>

              {/* Wishlist Button */}
              <Link href="/account" className="action-btn" title="Wishlist" aria-label="Wishlist">
                <Heart size={19} />
                {wishlist.length > 0 && (
                  <span className="action-badge">{wishlist.length}</span>
                )}
              </Link>

              {/* Compare Button */}
              <Link href="/compare" className="action-btn" title="Compare Products" aria-label="Compare">
                <GitCompare size={19} />
                {compareList.length > 0 && (
                  <span className="action-badge">{compareList.length}</span>
                )}
              </Link>

              {/* Cart Drawer Trigger */}
              <button
                className="cart-action-btn"
                onClick={() => setIsCartOpen(true)}
                aria-label="View Shopping Cart"
              >
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <ShoppingBag size={20} />
                  {cartCount > 0 && (
                    <span className="action-badge">{cartCount}</span>
                  )}
                </div>
                <div className="cart-info">
                  <span className="cart-label">My Cart</span>
                  <span className="cart-total-price">{formatLKR(cartTotal)}</span>
                </div>
              </button>

              {/* Account Link */}
              <Link href="/account" className="action-btn" title="Account & Orders" aria-label="Account">
                <User size={19} />
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
