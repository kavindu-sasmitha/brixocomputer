import type { Metadata } from 'next';
import './globals.css';
import './components.css';
import './pages.css';

import { StoreProvider } from '@/context/StoreContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/components/layout/CartDrawer';
import { SearchOverlay } from '@/components/layout/SearchOverlay';
import { QuickViewModal } from '@/components/layout/QuickViewModal';
import { CompareTray } from '@/components/layout/CompareTray';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { MobileDrawer } from '@/components/layout/MobileDrawer';
import { MobileBottomBar } from '@/components/layout/MobileBottomBar';
import { ToastContainer } from '@/components/ui/Toast';

export const metadata: Metadata = {
  title: 'Brixo Computers | Sri Lanka’s Premier Laptop & Custom PC Store',
  description:
    'Power Your Performance. Official dealer for ASUS ROG, Apple MacBooks, Lenovo Legion, NVIDIA RTX 40-series GPUs, AMD Ryzen CPUs, and handcrafted liquid-cooled gaming PCs in Sri Lanka with Island-wide delivery.',
  keywords: [
    'Brixo Computers',
    'Gaming Laptops Sri Lanka',
    'Custom PC Builder Sri Lanka',
    'RTX 4090 Sri Lanka',
    'Apple MacBook Pro Colombo',
    'Handsfree Sri Lanka computers',
    'Koko installment laptops',
  ],
  authors: [{ name: 'Brixo Computers (Pvt) Ltd' }],
  icons: {
    icon: '/images/favicon.png',
    shortcut: '/images/favicon.png',
    apple: '/images/favicon.png',
  },
  openGraph: {
    title: 'Brixo Computers | Power Your Performance',
    description: 'High-Performance Laptops, Desktops, PC Components & Certified Pre-Owned with Official Warranty.',
    url: 'https://brixo.lk',
    siteName: 'Brixo Computers',
    images: [
      {
        url: '/images/logo.png',
        width: 1024,
        height: 1024,
        alt: 'Brixo Computers Mark',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <link rel="icon" href="/images/favicon.png" />
      </head>
      <body>
        <StoreProvider>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />

          {/* Interactive Global Modals and Drawers */}
          <CartDrawer />
          <SearchOverlay />
          <QuickViewModal />
          <CompareTray />
          <FloatingWhatsApp />
          <MobileDrawer />
          <MobileBottomBar />
          <ToastContainer />
        </StoreProvider>
      </body>
    </html>
  );
}
