import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { REVIEWS } from '../data/hotel';

export default function Reviews() {
  return (
    <section id="reviews" className="reviews-section">
      <div className="page-shell">
        <div className="section-intro">
          <h2>Apprécié par nos voyageurs.</h2>
          <p>Voyages d'affaires, séjours en couple ou séminaires à 10 minutes de la Tour Hassan.</p>
        </div>

        <div className="reviews-grid">
          {REVIEWS.map((r, i) => (
            <article key={i} className="review-card">
              <div>
                <div style={{ display: 'flex', gap: '3px', marginBottom: '14px' }}>
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <Star key={j} size={16} fill="#9a6e32" color="#9a6e32" />
                  ))}
                </div>
                <p style={{ fontSize: '15px', color: 'var(--text)', lineHeight: 1.6, margin: '0 0 22px' }}>
                  "{r.text}"
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '50%',
                  background: 'var(--accent-soft)', color: 'var(--accent-deep)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, fontSize: '15px'
                }}>{r.name.charAt(0)}</div>
                <div>
                  <div style={{ fontWeight: 650, fontSize: '14px' }}>{r.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{r.origin} · {r.date}</div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="road-cta" style={{ marginTop: '80px', marginBottom: 0 }}>
          <div>
            <p>45 Avenue Moulay Ismail · Quartier Hassan</p>
            <h2>Préparez votre séjour à Rabat.</h2>
          </div>
          <a className="light-button" href="#book">
            Vérifier les disponibilités
            <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
