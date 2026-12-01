import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { ADDRESS, EMAIL, MAPS_URL, PHONE_DISPLAY, PHONE_LANDLINE, WHATSAPP_NUMBER } from '../data/hotel';

export default function Footer() {
  return (
    <footer id="contact">
      <div className="page-shell">
        <div className="footer-grid">
          <div>
            <a className="brand" href="#top" style={{ marginBottom: '12px' }}>
              <span className="brand-mark" aria-hidden="true">R</span>
              <span>Hôtel Rihab Rabat</span>
            </a>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', maxWidth: '320px', lineHeight: 1.6, margin: '10px 0 0' }}>
              Hôtel 4 étoiles au cœur du quartier Hassan à Rabat. Réservation directe, sans commission de plateforme.
            </p>
          </div>

          <div className="footer-col">
            <h4>Contact & Adresse</h4>
            <div className="footer-links-col">
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer"><MapPin size={15} /> {ADDRESS}</a>
              <a href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`}><Phone size={15} /> {PHONE_DISPLAY} (WhatsApp)</a>
              <a href={`tel:${PHONE_LANDLINE.replace(/\s/g, '')}`}><Phone size={15} /> {PHONE_LANDLINE} (Réception)</a>
              <a href={`mailto:${EMAIL}`}><Mail size={15} /> {EMAIL}</a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <div className="footer-links-col">
              <a href="#rooms">Chambres & Suites</a>
              <a href="#services">Services & Sky Garden</a>
              <a href="#reviews">Avis clients</a>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">Réception WhatsApp 24/7</a>
            </div>
          </div>
        </div>

        <div className="copyright">
          <span>© {new Date().getFullYear()} Hôtel Rihab Rabat · Tous droits réservés</span>
          <span>Réservation directe sans commission</span>
        </div>
      </div>
    </footer>
  );
}
