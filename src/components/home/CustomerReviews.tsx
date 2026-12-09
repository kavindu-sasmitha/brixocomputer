'use client';

import React from 'react';
import { REVIEWS } from '@/data/products';
import { Star, CheckCircle, Quote } from 'lucide-react';

export function CustomerReviews() {
  return (
    <section style={{ padding: '75px 0', borderTop: '1px solid var(--border-subtle)', backgroundColor: '#050505' }}>
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-tag">Verified Feedback</div>
            <h2 className="section-title">What Our Customers Say</h2>
            <p className="section-subtitle">
              Real experiences from tech enthusiasts, creators, and professionals across Sri Lanka.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#10B981', fontWeight: 600 }}>
            <Star size={16} fill="#FBBF24" stroke="#FBBF24" />
            <span>4.9 / 5.0 Average Rating (500+ Google Reviews)</span>
          </div>
        </div>

        <div className="grid grid-cols-4">
          {REVIEWS.map((rev) => (
            <div key={rev.id} className="review-card">
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <div className="review-stars">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} size={14} fill="#FBBF24" stroke="#FBBF24" />
                    ))}
                  </div>
                  <Quote size={20} color="#333333" />
                </div>

                <p className="review-text">&ldquo;{rev.content}&rdquo;</p>
              </div>

              <div>
                <div style={{ fontSize: '11px', color: '#2F6BFF', fontWeight: 700, marginBottom: '6px' }}>
                  Purchased: {rev.product}
                </div>
                <div className="review-author-wrap">
                  <div>
                    <div className="review-author-name">{rev.author}</div>
                    <div className="review-author-loc">{rev.city} • {rev.date}</div>
                  </div>

                  {rev.verified && (
                    <span className="verified-badge">
                      <CheckCircle size={13} /> Verified
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
