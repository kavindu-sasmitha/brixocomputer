'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import './admin.css';
import { apiService, DashboardStats, AdminUser } from '@/services/api';
import { Product, PRODUCTS, formatLKR } from '@/data/products';
import {
  Package,
  Layers,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Plus,
  Search,
  RefreshCw,
  Edit2,
  Trash2,
  ExternalLink,
  X,
  TrendingUp,
  User,
  Lock,
  Eye,
  EyeOff,
  LogOut,
  ShieldCheck,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';

export default function AdminDashboardPage() {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(false);

  // Login Form State
  const [loginUsername, setLoginUsername] = useState<string>('');
  const [loginPassword, setLoginPassword] = useState<string>('');
  const [loginError, setLoginError] = useState<string>('');
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  // Inventory & Products State
  const [products, setProducts] = useState<Product[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isBackendOnline, setIsBackendOnline] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [stockFilter, setStockFilter] = useState<'all' | 'in' | 'out'>('all');
  const [sortBy, setSortBy] = useState<string>('newest');

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  // Toast feedback
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Check auth on mount
  useEffect(() => {
    const authenticated = apiService.isAuthenticated();
    if (authenticated) {
      setIsAuthenticated(true);
      setCurrentUser(apiService.getCurrentUser());
    }
    setIsAuthLoading(false);
  }, []);

  // Load Inventory Data
  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const isOnline = await apiService.checkHealth();
      setIsBackendOnline(isOnline);

      if (isOnline) {
        const [fetchedProducts, fetchedStats] = await Promise.all([
          apiService.getProducts(),
          apiService.getStats()
        ]);
        setProducts(fetchedProducts);
        setStats(fetchedStats);
      } else {
        // Fallback to static data
        setProducts(PRODUCTS);
        const inStock = PRODUCTS.filter(p => p.inStock).length;
        setStats({
          totalProducts: PRODUCTS.length,
          inStockCount: inStock,
          outOfStockCount: PRODUCTS.length - inStock,
          totalInventoryValue: PRODUCTS.reduce((sum, p) => sum + (p.cashPrice * (p.stockCount || 1)), 0),
          categoryBreakdown: {}
        });
      }
    } catch (err) {
      console.error('Error fetching admin data:', err);
      setProducts(PRODUCTS);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated, loadData]);

  // Handle Login Submission
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);

    try {
      // Backend authentication check with hardcoded credentials: username=daham / password=daham123
      const res = await apiService.login(loginUsername.trim(), loginPassword.trim());

      if (res.success) {
        setIsAuthenticated(true);
        setCurrentUser(res.user || { username: 'daham', name: 'Daham', role: 'admin' });
        showToast('Welcome back, Daham! Authentication successful.', 'success');
      } else {
        setLoginError(res.error || 'Invalid username or password. Access denied.');
      }
    } catch (err: any) {
      setLoginError(err.message || 'Login error occurred. Please check credentials.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Handle Logout
  const handleLogout = () => {
    apiService.logout();
    setIsAuthenticated(false);
    setCurrentUser(null);
    setLoginUsername('');
    setLoginPassword('');
    showToast('You have been logged out from Admin Portal.', 'success');
  };

  // Quick Stock Toggle Handler
  const handleToggleStock = async (product: Product) => {
    const newStatus = !product.inStock;
    const newCount = newStatus ? (product.stockCount > 0 ? product.stockCount : 5) : 0;

    // Optimistic UI update
    setProducts(prev =>
      prev.map(p =>
        p.id === product.id ? { ...p, inStock: newStatus, stockCount: newCount } : p
      )
    );

    try {
      if (isBackendOnline) {
        await apiService.toggleStock(product.id, newStatus, newCount);
        const updatedStats = await apiService.getStats();
        setStats(updatedStats);
      }
      showToast(
        `"${product.name}" marked as ${newStatus ? 'IN STOCK' : 'OUT OF STOCK'}`,
        'success'
      );
    } catch (err: any) {
      showToast(err.message || 'Failed to update stock', 'error');
      loadData();
    }
  };

  // Delete product handler
  const handleDeleteProduct = async () => {
    if (!productToDelete) return;
    try {
      if (isBackendOnline) {
        await apiService.deleteProduct(productToDelete.id);
        const updatedStats = await apiService.getStats();
        setStats(updatedStats);
      }
      setProducts(prev => prev.filter(p => p.id !== productToDelete.id));
      showToast(`Product "${productToDelete.name}" deleted successfully`, 'success');
      setProductToDelete(null);
    } catch (err: any) {
      showToast(err.message || 'Failed to delete product', 'error');
    }
  };

  // Filtered & sorted products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (categoryFilter !== 'all') {
      result = result.filter(p => p.category.toLowerCase() === categoryFilter.toLowerCase());
    }

    if (stockFilter === 'in') {
      result = result.filter(p => p.inStock);
    } else if (stockFilter === 'out') {
      result = result.filter(p => !p.inStock);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.id.toLowerCase().includes(q) ||
          (p.category && p.category.toLowerCase().includes(q))
      );
    }

    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.cashPrice - b.cashPrice);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.cashPrice - a.cashPrice);
    } else if (sortBy === 'stock-asc') {
      result.sort((a, b) => a.stockCount - b.stockCount);
    }

    return result;
  }, [products, categoryFilter, stockFilter, searchQuery, sortBy]);

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'laptops', label: 'Laptops' },
    { id: 'desktops', label: 'Desktops' },
    { id: 'components', label: 'Components' },
    { id: 'monitors', label: 'Monitors' },
    { id: 'peripherals', label: 'Peripherals' },
    { id: 'storage', label: 'Storage' },
    { id: 'pre-owned', label: 'Pre-Owned' }
  ];

  // While checking initial localStorage auth
  if (isAuthLoading) {
    return (
      <div className="admin-login-screen">
        <div style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <RefreshCw size={20} className="animate-spin" />
          <span>Verifying security authorization...</span>
        </div>
      </div>
    );
  }

  // =========================================================================
  // LOGIN SCREEN (RESTRICTED ACCESS - Requires daham / daham123)
  // =========================================================================
  if (!isAuthenticated) {
    return (
      <div className="admin-login-screen">
        {toast && (
          <div className={`admin-toast ${toast.type}`}>
            {toast.type === 'success' ? <CheckCircle2 size={18} color="#10B981" /> : <AlertTriangle size={18} color="#EF4444" />}
            <span>{toast.message}</span>
          </div>
        )}

        <div className="admin-login-card corner-cut">
          <div className="admin-login-header">
            <img src="/images/logo.png" alt="Brixo Logo" className="admin-login-logo" />
            <h1 className="admin-login-title">BRIXO COMMAND CENTER</h1>
            <p className="admin-login-sub">Administrator Inventory & Stock Gateway</p>
            <div className="admin-security-tag corner-cut-sm">
              <ShieldAlert size={12} />
              <span>Restricted Access • Authorized Only</span>
            </div>
          </div>

          {loginError && (
            <div className="admin-login-error corner-cut-sm">
              <AlertTriangle size={16} />
              <span>{loginError}</span>
            </div>
          )}

          <form className="admin-login-form" onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">Username</label>
              <div className="input-with-icon">
                <User size={16} className="input-icon-left" />
                <input
                  type="text"
                  required
                  autoFocus
                  placeholder="Enter admin username"
                  className="form-input corner-cut-sm"
                  value={loginUsername}
                  onChange={e => setLoginUsername(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-with-icon">
                <Lock size={16} className="input-icon-left" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter admin password"
                  className="form-input corner-cut-sm"
                  value={loginPassword}
                  onChange={e => setLoginPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="input-action-right"
                  onClick={() => setShowPassword(!showPassword)}
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-accent btn-cut"
              style={{ marginTop: '10px', width: '100%' }}
              disabled={isLoggingIn}
            >
              {isLoggingIn ? (
                <>
                  <RefreshCw size={15} className="animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <ShieldCheck size={16} />
                  <span>Sign In to Admin Portal</span>
                  <ArrowRight size={14} />
                </>
              )}
            </button>

            <div style={{ textAlign: 'center', marginTop: '14px' }}>
              <Link href="/" className="top-bar-link" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                ← Return to Public Storefront
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // =========================================================================
  // AUTHENTICATED ADMIN DASHBOARD
  // =========================================================================
  return (
    <div className="admin-wrapper">
      {/* Toast feedback */}
      {toast && (
        <div className={`admin-toast ${toast.type}`}>
          {toast.type === 'success' ? <CheckCircle2 size={18} color="#10B981" /> : <AlertTriangle size={18} color="#EF4444" />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Admin Sticky Navigation */}
      <nav className="admin-navbar">
        <div className="container">
          <div className="admin-navbar-inner">
            <Link href="/" className="admin-brand">
              <img src="/images/logo.png" alt="Brixo Logo" className="admin-brand-logo" />
              <div className="admin-brand-info">
                <span className="admin-brand-title">BRIXO INVENTORY COMMAND</span>
                <span className="admin-badge-sub">Admin Dashboard & API</span>
              </div>
            </Link>

            <div className="admin-nav-actions">
              <div className="server-status-pill">
                <span className={`server-status-dot ${isBackendOnline ? 'online' : 'offline'}`} />
                <span>
                  {isBackendOnline ? 'Express API: Online (Port 5000)' : 'Backend: Offline (Static Mode)'}
                </span>
              </div>

              {/* Logged in Admin User Info */}
              <div className="admin-user-pill corner-cut-sm">
                <ShieldCheck size={14} color="#10B981" />
                <span>Logged in: <strong className="username-highlight">{currentUser?.username || 'daham'}</strong></span>
              </div>

              <button
                className="btn btn-primary btn-cut-sm"
                onClick={() => setIsAddModalOpen(true)}
              >
                <Plus size={15} />
                <span>Add Product</span>
              </button>

              <Link href="/shop" target="_blank" className="btn btn-outline btn-cut-sm">
                <span>View Store</span>
                <ExternalLink size={13} />
              </Link>

              {/* Logout Button */}
              <button
                className="logout-icon-btn corner-cut-sm"
                onClick={handleLogout}
                title="Sign out of admin session"
              >
                <LogOut size={13} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="container">
        {/* Header Section */}
        <section className="admin-header-section">
          <div className="admin-header-title-row">
            <div>
              <h1 className="admin-page-title">Inventory & Stock Manager</h1>
              <p className="admin-page-subtitle">
                Welcome, <strong>{currentUser?.name || 'Daham'}</strong>. Real-time stock toggling, price editing, product additions and catalogue management.
              </p>
            </div>
            <button
              className="btn btn-outline btn-cut-sm"
              onClick={loadData}
              title="Refresh Data from Express Backend"
            >
              <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
              <span>Refresh Inventory</span>
            </button>
          </div>

          {/* Metric Cards */}
          <div className="admin-stats-grid">
            <div className="admin-stat-card highlight corner-cut-sm">
              <div className="admin-stat-top">
                <span className="admin-stat-label">Total Catalog</span>
                <div className="admin-stat-icon-wrap">
                  <Package size={18} />
                </div>
              </div>
              <div className="admin-stat-value">{stats?.totalProducts ?? products.length}</div>
              <div className="admin-stat-meta">Active SKU items in catalog</div>
            </div>

            <div className="admin-stat-card success corner-cut-sm">
              <div className="admin-stat-top">
                <span className="admin-stat-label">In Stock Items</span>
                <div className="admin-stat-icon-wrap">
                  <CheckCircle2 size={18} color="#10B981" />
                </div>
              </div>
              <div className="admin-stat-value" style={{ color: '#10B981' }}>
                {stats?.inStockCount ?? products.filter(p => p.inStock).length}
              </div>
              <div className="admin-stat-meta">Ready for immediate dispatch</div>
            </div>

            <div className="admin-stat-card warning corner-cut-sm">
              <div className="admin-stat-top">
                <span className="admin-stat-label">Out of Stock Items</span>
                <div className="admin-stat-icon-wrap">
                  <XCircle size={18} color="#EF4444" />
                </div>
              </div>
              <div className="admin-stat-value" style={{ color: '#EF4444' }}>
                {stats?.outOfStockCount ?? products.filter(p => !p.inStock).length}
              </div>
              <div className="admin-stat-meta">Requires restocking or supplier order</div>
            </div>

            <div className="admin-stat-card corner-cut-sm">
              <div className="admin-stat-top">
                <span className="admin-stat-label">Inventory Valuation</span>
                <div className="admin-stat-icon-wrap">
                  <TrendingUp size={18} color="var(--accent-blue)" />
                </div>
              </div>
              <div className="admin-stat-value">
                {formatLKR(stats?.totalInventoryValue ?? 0)}
              </div>
              <div className="admin-stat-meta">Based on cash discount price</div>
            </div>
          </div>
        </section>

        {/* Search, Filter & Controls */}
        <section className="admin-controls-card corner-cut-sm">
          <div className="admin-controls-row">
            {/* Search Input */}
            <div className="admin-search-wrapper">
              <Search size={16} className="admin-search-icon" />
              <input
                type="text"
                placeholder="Search by SKU, item name, brand..."
                className="admin-search-input corner-cut-sm"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Filters */}
            <div className="admin-filter-group">
              <select
                className="admin-select corner-cut-sm"
                value={stockFilter}
                onChange={e => setStockFilter(e.target.value as any)}
              >
                <option value="all">All Stock Status</option>
                <option value="in">In Stock Only</option>
                <option value="out">Out of Stock Only</option>
              </select>

              <select
                className="admin-select corner-cut-sm"
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
              >
                <option value="newest">Sort: Default / Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="stock-asc">Stock: Lowest First</option>
              </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="admin-category-pills">
            {categories.map(c => (
              <button
                key={c.id}
                className={`category-pill-btn corner-cut-sm ${categoryFilter === c.id ? 'active' : ''}`}
                onClick={() => setCategoryFilter(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </section>

        {/* Product Inventory Table */}
        <div className="admin-table-container corner-cut-sm">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product & SKU</th>
                <th>Category</th>
                <th>Regular Price</th>
                <th>Cash Price</th>
                <th>Stock Qty</th>
                <th>Stock Status (Click to Toggle)</th>
                <th>Warranty</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: '40px 20px' }}>
                    <div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                      No products found matching your search and filter criteria.
                    </div>
                  </td>
                </tr>
              ) : (
                filteredProducts.map(product => (
                  <tr key={product.id}>
                    {/* Product & SKU */}
                    <td>
                      <div className="product-cell-main">
                        <div className="product-cell-thumb corner-cut-sm">
                          <img
                            src={product.images?.[0] || 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=400&q=80'}
                            alt={product.name}
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=400&q=80';
                            }}
                          />
                        </div>
                        <div className="product-cell-title-col">
                          <div className="product-cell-name">{product.name}</div>
                          <div className="product-cell-sku">
                            SKU: {product.id} • {product.brand}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td>
                      <span className="category-tag corner-cut-sm">{product.category}</span>
                    </td>

                    {/* Regular Price */}
                    <td>
                      <span className="price-regular-col">{formatLKR(product.regularPrice)}</span>
                    </td>

                    {/* Cash Discount Price */}
                    <td>
                      <div className="price-cash-col">
                        <span>{formatLKR(product.cashPrice)}</span>
                        <span className="cash-label">Cash Price</span>
                      </div>
                    </td>

                    {/* Stock Qty */}
                    <td>
                      <span className="stock-qty-pill">
                        <strong>{product.stockCount}</strong> units
                      </span>
                    </td>

                    {/* Stock Toggle Action */}
                    <td>
                      <button
                        className={`stock-toggle-btn ${product.inStock ? 'in-stock' : 'out-stock'}`}
                        onClick={() => handleToggleStock(product)}
                        title="Click to toggle In Stock / Out of Stock status"
                      >
                        {product.inStock ? (
                          <>
                            <CheckCircle2 size={13} />
                            <span>IN STOCK</span>
                          </>
                        ) : (
                          <>
                            <XCircle size={13} />
                            <span>OUT OF STOCK</span>
                          </>
                        )}
                      </button>
                    </td>

                    {/* Warranty */}
                    <td>
                      <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                        {product.warranty}
                      </span>
                    </td>

                    {/* Actions */}
                    <td>
                      <div className="table-actions-cell" style={{ justifyContent: 'flex-end' }}>
                        <Link
                          href={`/product/${product.id}`}
                          target="_blank"
                          className="action-icon-btn corner-cut-sm"
                          title="View on store"
                        >
                          <ExternalLink size={13} />
                        </Link>

                        <button
                          className="action-icon-btn corner-cut-sm"
                          onClick={() => {
                            setEditingProduct(product);
                            setIsEditModalOpen(true);
                          }}
                          title="Edit Product Details"
                        >
                          <Edit2 size={13} />
                        </button>

                        <button
                          className="action-icon-btn delete-btn corner-cut-sm"
                          onClick={() => setProductToDelete(product)}
                          title="Delete Product"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>

      {/* ADD PRODUCT MODAL */}
      {isAddModalOpen && (
        <ProductFormModal
          title="Add New Inventory Product"
          submitLabel="Create Product"
          onClose={() => setIsAddModalOpen(false)}
          onSubmit={async (formData) => {
            try {
              if (isBackendOnline) {
                const created = await apiService.createProduct(formData);
                setProducts(prev => [created, ...prev]);
                const updatedStats = await apiService.getStats();
                setStats(updatedStats);
              } else {
                const newProduct = {
                  ...formData,
                  id: `BX-${Date.now().toString().slice(-4)}`
                } as Product;
                setProducts(prev => [newProduct, ...prev]);
              }
              showToast(`Product "${formData.name}" added successfully!`, 'success');
              setIsAddModalOpen(false);
            } catch (err: any) {
              showToast(err.message || 'Failed to add product', 'error');
            }
          }}
        />
      )}

      {/* EDIT PRODUCT MODAL */}
      {isEditModalOpen && editingProduct && (
        <ProductFormModal
          title={`Edit Product: ${editingProduct.name}`}
          submitLabel="Save Changes"
          initialData={editingProduct}
          onClose={() => {
            setIsEditModalOpen(false);
            setEditingProduct(null);
          }}
          onSubmit={async (formData) => {
            try {
              if (isBackendOnline) {
                const updated = await apiService.updateProduct(editingProduct.id, formData);
                setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
                const updatedStats = await apiService.getStats();
                setStats(updatedStats);
              } else {
                setProducts(prev =>
                  prev.map(p => (p.id === editingProduct.id ? { ...p, ...formData } : p))
                );
              }
              showToast(`Product "${formData.name}" updated successfully!`, 'success');
              setIsEditModalOpen(false);
              setEditingProduct(null);
            } catch (err: any) {
              showToast(err.message || 'Failed to update product', 'error');
            }
          }}
        />
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {productToDelete && (
        <div className="modal-overlay">
          <div className="modal-dialog corner-cut" style={{ maxWidth: '440px' }}>
            <div className="modal-header">
              <div className="modal-title" style={{ color: '#EF4444', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AlertTriangle size={18} />
                <span>Confirm Deletion</span>
              </div>
              <button
                className="modal-close-btn"
                onClick={() => setProductToDelete(null)}
              >
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
              <p style={{ fontSize: '14px', lineHeight: '1.5' }}>
                Are you sure you want to permanently delete{' '}
                <strong style={{ color: '#ffffff' }}>"{productToDelete.name}"</strong> (SKU: {productToDelete.id}) from the Brixo inventory system?
              </p>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                This action cannot be undone. The item will be removed from both the backend API and public storefront.
              </p>
            </div>
            <div className="modal-footer">
              <button
                className="btn btn-outline btn-cut-sm"
                onClick={() => setProductToDelete(null)}
              >
                Cancel
              </button>
              <button
                className="btn btn-accent btn-cut-sm"
                style={{ backgroundColor: '#EF4444' }}
                onClick={handleDeleteProduct}
              >
                <Trash2 size={13} />
                <span>Delete Permanently</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Reusable Product Form Modal for Add & Edit
interface ProductFormModalProps {
  title: string;
  submitLabel: string;
  initialData?: Product;
  onClose: () => void;
  onSubmit: (formData: any) => Promise<void>;
}

function ProductFormModal({
  title,
  submitLabel,
  initialData,
  onClose,
  onSubmit
}: ProductFormModalProps) {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    brand: initialData?.brand || 'Brixo Computers',
    category: initialData?.category || 'laptops',
    subCategory: initialData?.subCategory || 'Gaming Laptops',
    regularPrice: initialData?.regularPrice || '',
    cashPrice: initialData?.cashPrice || '',
    stockCount: initialData?.stockCount !== undefined ? initialData.stockCount : 5,
    inStock: initialData?.inStock !== undefined ? initialData.inStock : true,
    condition: initialData?.condition || 'Brand New',
    warranty: initialData?.warranty || '2 Years Official Warranty',
    badge: initialData?.badge || '',
    badgeType: initialData?.badgeType || 'sale',
    shortDesc: initialData?.shortDesc || '',
    imageUrl: initialData?.images?.[0] || '',
    processor: initialData?.specs?.processor || '',
    ram: initialData?.specs?.ram || '',
    storage: initialData?.specs?.storage || '',
    gpu: initialData?.specs?.gpu || '',
    display: initialData?.specs?.display || '',
    isFeatured: Boolean(initialData?.isFeatured),
    isNew: Boolean(initialData?.isNew),
    isDeal: Boolean(initialData?.isDeal)
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.cashPrice) {
      alert('Please fill out Name and Cash Price');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload: any = {
        name: formData.name,
        brand: formData.brand,
        category: formData.category,
        subCategory: formData.subCategory,
        regularPrice: Number(formData.regularPrice) || Number(formData.cashPrice) + 15000,
        cashPrice: Number(formData.cashPrice),
        stockCount: Number(formData.stockCount),
        inStock: Boolean(formData.inStock),
        condition: formData.condition,
        warranty: formData.warranty,
        badge: formData.badge,
        badgeType: formData.badgeType,
        shortDesc: formData.shortDesc || `${formData.name} available at Brixo Computers Sri Lanka.`,
        images: formData.imageUrl ? [formData.imageUrl] : [
          'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80'
        ],
        colors: ['Black'],
        specs: {
          ...(formData.processor ? { processor: formData.processor } : {}),
          ...(formData.ram ? { ram: formData.ram } : {}),
          ...(formData.storage ? { storage: formData.storage } : {}),
          ...(formData.gpu ? { gpu: formData.gpu } : {}),
          ...(formData.display ? { display: formData.display } : {})
        },
        isFeatured: formData.isFeatured,
        isNew: formData.isNew,
        isDeal: formData.isDeal
      };

      await onSubmit(payload);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-dialog corner-cut">
        <div className="modal-header">
          <div className="modal-title">{title}</div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
          <div className="modal-body">
            {/* General Information */}
            <div className="form-group">
              <label className="form-label">Product Name / Model *</label>
              <input
                type="text"
                className="form-input corner-cut-sm"
                required
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. ASUS ROG Strix SCAR 16 RTX 4080"
              />
            </div>

            <div className="form-grid-3">
              <div className="form-group">
                <label className="form-label">Brand</label>
                <input
                  type="text"
                  className="form-input corner-cut-sm"
                  value={formData.brand}
                  onChange={e => setFormData({ ...formData, brand: e.target.value })}
                  placeholder="e.g. ASUS, MSI, Apple"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Category *</label>
                <select
                  className="form-select corner-cut-sm"
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value as any })}
                >
                  <option value="laptops">Laptops</option>
                  <option value="desktops">Desktops</option>
                  <option value="components">Components</option>
                  <option value="monitors">Monitors</option>
                  <option value="peripherals">Peripherals</option>
                  <option value="storage">Storage</option>
                  <option value="pre-owned">Pre-Owned</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Sub-Category</label>
                <input
                  type="text"
                  className="form-input corner-cut-sm"
                  value={formData.subCategory}
                  onChange={e => setFormData({ ...formData, subCategory: e.target.value })}
                  placeholder="e.g. Gaming, Ultrabook"
                />
              </div>
            </div>

            {/* Pricing and Stock */}
            <div className="form-grid-3">
              <div className="form-group">
                <label className="form-label">Regular Price (LKR)</label>
                <input
                  type="number"
                  className="form-input corner-cut-sm"
                  value={formData.regularPrice}
                  onChange={e => setFormData({ ...formData, regularPrice: e.target.value })}
                  placeholder="e.g. 520000"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Cash Discount Price (LKR) *</label>
                <input
                  type="number"
                  className="form-input corner-cut-sm"
                  required
                  value={formData.cashPrice}
                  onChange={e => setFormData({ ...formData, cashPrice: e.target.value })}
                  placeholder="e.g. 485000"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Stock Quantity</label>
                <input
                  type="number"
                  className="form-input corner-cut-sm"
                  value={formData.stockCount}
                  onChange={e => setFormData({ ...formData, stockCount: Number(e.target.value) })}
                  placeholder="e.g. 8"
                />
              </div>
            </div>

            {/* In Stock Toggle & Badges */}
            <div className="form-grid-2">
              <div className="form-group" style={{ justifyContent: 'center' }}>
                <label className="form-checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.inStock}
                    onChange={e => setFormData({ ...formData, inStock: e.target.checked })}
                  />
                  <span>Mark as "In Stock" (Available for Purchase)</span>
                </label>
              </div>

              <div className="form-group">
                <label className="form-label">Warranty Details</label>
                <input
                  type="text"
                  className="form-input corner-cut-sm"
                  value={formData.warranty}
                  onChange={e => setFormData({ ...formData, warranty: e.target.value })}
                  placeholder="e.g. 2 Years Official Warranty"
                />
              </div>
            </div>

            {/* Image URL */}
            <div className="form-group">
              <label className="form-label">Image URL</label>
              <input
                type="url"
                className="form-input corner-cut-sm"
                value={formData.imageUrl}
                onChange={e => setFormData({ ...formData, imageUrl: e.target.value })}
                placeholder="https://images.unsplash.com/..."
              />
            </div>

            {/* Specs Quick Input */}
            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
              <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '12px', color: 'var(--accent-blue)' }}>
                Hardware Specifications (Optional)
              </div>
              <div className="form-grid-3">
                <div className="form-group">
                  <label className="form-label">Processor (CPU)</label>
                  <input
                    type="text"
                    className="form-input corner-cut-sm"
                    value={formData.processor}
                    onChange={e => setFormData({ ...formData, processor: e.target.value })}
                    placeholder="e.g. Intel Core i9-14900HX"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Graphics (GPU)</label>
                  <input
                    type="text"
                    className="form-input corner-cut-sm"
                    value={formData.gpu}
                    onChange={e => setFormData({ ...formData, gpu: e.target.value })}
                    placeholder="e.g. NVIDIA RTX 4080 12GB"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Memory (RAM)</label>
                  <input
                    type="text"
                    className="form-input corner-cut-sm"
                    value={formData.ram}
                    onChange={e => setFormData({ ...formData, ram: e.target.value })}
                    placeholder="e.g. 32GB DDR5 5600MHz"
                  />
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="form-group">
              <label className="form-label">Short Description</label>
              <textarea
                className="form-textarea corner-cut-sm"
                value={formData.shortDesc}
                onChange={e => setFormData({ ...formData, shortDesc: e.target.value })}
                placeholder="Key highlights and overview..."
              />
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-outline btn-cut-sm"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-accent btn-cut-sm"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <RefreshCw size={13} className="animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 size={13} />
                  <span>{submitLabel}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
