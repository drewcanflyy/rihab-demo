import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/hotel';

const NAV = [
  { label: 'Chambres & Suites', href: '#rooms' },
  { label: 'Services', href: '#services' },
  { label: 'Avis', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand" href="#top" aria-label="Hôtel Rihab Rabat accueil">
          <span className="brand-mark" aria-hidden="true">R</span>
          <span>Hôtel Rihab</span>
        </a>

        <nav className="desktop-nav" aria-label="Navigation principale">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>

        <a
          className="nav-cta"
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Bonjour Hôtel Rihab, je souhaite réserver une chambre à Rabat.")}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Réserver en direct
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav className="mobile-nav" aria-label="Navigation mobile">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
          ))}
          <a
            className="mobile-nav-cta"
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Bonjour Hôtel Rihab, je souhaite réserver une chambre à Rabat.")}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            Réserver sur WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
