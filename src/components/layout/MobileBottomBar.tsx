'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStore } from '@/context/StoreContext';
import { Home, Grid, ShoppingBag, Cpu, User } from 'lucide-react';

export function MobileBottomBar() {
  const pathname = usePathname();
  const { cartCount, setIsCartOpen } = useStore();

  return (
    <nav className="mobile-bottom-bar" aria-label="Mobile Navigation Bar">
      <Link
        href="/"
        className={`bottom-bar-item ${pathname === '/' ? 'active' : ''}`}
      >
        <Home size={19} />
        <span>Home</span>
      </Link>

      <Link
        href="/shop"
        className={`bottom-bar-item ${pathname === '/shop' ? 'active' : ''}`}
      >
        <Grid size={19} />
        <span>Shop</span>
      </Link>

      <Link
        href="/pc-builder"
        className={`bottom-bar-item ${pathname === '/pc-builder' ? 'active' : ''}`}
      >
        <Cpu size={19} />
        <span>Builder</span>
      </Link>

      <button
        onClick={() => setIsCartOpen(true)}
        className="bottom-bar-item"
        style={{ background: 'none', border: 'none' }}
        aria-label="Open cart"
      >
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <ShoppingBag size={19} />
          {cartCount > 0 && (
            <span className="bottom-bar-badge">{cartCount}</span>
          )}
        </div>
        <span>Cart</span>
      </button>

      <Link
        href="/account"
        className={`bottom-bar-item ${pathname === '/account' ? 'active' : ''}`}
      >
        <User size={19} />
        <span>Account</span>
      </Link>
    </nav>
  );
}
