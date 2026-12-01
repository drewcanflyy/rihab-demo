import React, { useState } from 'react';
import { ArrowRight, Calendar, ChevronDown, Users } from 'lucide-react';
import { HERO_IMAGE, WHATSAPP_NUMBER } from '../data/hotel';

function formatDate(date) {
  return date.toISOString().slice(0, 10);
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

const today = new Date();

export default function Hero({ onSearch }) {
  const [form, setForm] = useState({
    checkin: formatDate(addDays(today, 1)),
    checkout: formatDate(addDays(today, 3)),
    guests: '2 Adultes',
  });
  const [error, setError] = useState('');

  const updateField = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.checkin || !form.checkout || form.checkout <= form.checkin) {
      setError('La date de départ doit être après la date d’arrivée.');
      return;
    }
    const nights = Math.max(
      1,
      Math.round((new Date(form.checkout) - new Date(form.checkin)) / (1000 * 60 * 60 * 24))
    );
    onSearch({ ...form, nights });
  };

  return (
    <main id="top">
      <section className="hero">
        <img className="hero-image" src={HERO_IMAGE} alt="Façade de l'Hôtel Rihab Rabat" />
        <div className="hero-scrim" />

        <div className="hero-content page-shell">
          <p className="eyebrow">Hôtel 4★ · Quartier Hassan, Rabat</p>
          <h1>
            Votre séjour à Rabat,<br />en toute sérénité.
          </h1>
          <p className="hero-copy">
            À 10 minutes de la Tour Hassan. Chambres rénovées, restaurant panoramique Sky Garden et parking gratuit avec borne électrique — réservez en direct sans commission.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#rooms">
              Découvrir les chambres
              <ArrowRight size={17} />
            </a>
            <a
              className="wa-pill-button"
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Bonjour Hôtel Rihab, je souhaite vérifier vos disponibilités à Rabat.")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Réception
            </a>
          </div>
        </div>
      </section>

      <section className="booking-wrap page-shell" id="book" aria-label="Vérifier les disponibilités">
        <form className="booking-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="checkin">Arrivée</label>
            <div className="input-shell">
              <Calendar size={18} aria-hidden="true" />
              <input id="checkin" name="checkin" type="date" min={formatDate(today)} value={form.checkin} onChange={updateField} />
            </div>
          </div>

          <div className="field">
            <label htmlFor="checkout">Départ</label>
            <div className="input-shell">
              <Calendar size={18} aria-hidden="true" />
              <input id="checkout" name="checkout" type="date" min={form.checkin} value={form.checkout} onChange={updateField} />
            </div>
          </div>

          <div className="field">
            <label htmlFor="guests">Voyageurs</label>
            <div className="input-shell">
              <Users size={18} aria-hidden="true" />
              <select id="guests" name="guests" value={form.guests} onChange={updateField}>
                <option>1 Adulte (Affaires)</option>
                <option>2 Adultes</option>
                <option>2 Adultes + 1 Enfant</option>
                <option>Famille / Groupe</option>
              </select>
              <ChevronDown size={15} aria-hidden="true" />
            </div>
          </div>

          <button className="search-button" type="submit">
            <span>Disponibilités</span>
            <ArrowRight size={17} />
          </button>

          {error && <p className="form-error" role="alert">{error}</p>}
        </form>
      </section>
    </main>
  );
}
