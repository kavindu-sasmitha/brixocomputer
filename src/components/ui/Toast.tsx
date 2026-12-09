'use client';

import React from 'react';
import { useStore } from '@/context/StoreContext';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';

export function ToastContainer() {
  const { toasts, removeToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div key={toast.id} className="toast">
          <div className="toast-icon">
            {toast.type === 'info' && <Info size={18} />}
            {toast.type === 'warning' && <AlertTriangle size={18} />}
            {(!toast.type || toast.type === 'success') && <CheckCircle2 size={18} />}
          </div>
          <span style={{ flex: 1 }}>{toast.text}</span>
          <button
            onClick={() => removeToast(toast.id)}
            style={{ color: '#888888', display: 'flex', alignItems: 'center' }}
            aria-label="Dismiss"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
