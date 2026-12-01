import React, { useState } from 'react';
import { ArrowRight, BedDouble, Maximize2, SlidersHorizontal, Users } from 'lucide-react';

const FILTERS = [
  { id: 'all', label: 'Toutes' },
  { id: 'chambre', label: 'Chambres' },
  { id: 'suite', label: 'Suites' },
];

export default function Rooms({ rooms, onToggleAvailability, onSelectRoom }) {
  const [filter, setFilter] = useState('all');
  const [hotelMode, setHotelMode] = useState(false);

  const visibleRooms = filter === 'all' ? rooms : rooms.filter((r) => r.category === filter);
  const availableCount = rooms.filter((r) => r.available).length;

  return (
    <section id="rooms" className="rooms-section page-shell">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '18px' }}>
        <div className="section-intro">
          <h2>Chambres & Suites.</h2>
          <p>
            Rénovées avec climatisation, minibar, coffre-fort et literie grand confort. {availableCount} catégories disponibles à la réservation directe.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setHotelMode((v) => !v)}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '10px 16px', borderRadius: '999px',
            border: '1px solid',
            borderColor: hotelMode ? 'var(--accent)' : 'var(--line)',
            background: hotelMode ? 'var(--accent-soft)' : 'var(--surface-solid)',
            color: hotelMode ? 'var(--accent-deep)' : 'var(--text-muted)',
            fontSize: '12px', fontWeight: 680
          }}
        >
          <SlidersHorizontal size={14} />
          {hotelMode ? 'Mode Hôtel : Actif (cliquez pour gérer)' : 'Gérer disponibilités (Démo)'}
        </button>
      </div>

      <div className="filter-row" role="group" aria-label="Filtrer les chambres">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            className={filter === f.id ? 'filter active' : 'filter'}
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="rooms-grid">
        {visibleRooms.map((room) => (
          <article key={room.id} className="room-card" style={{ opacity: room.available ? 1 : 0.72 }}>
            <div className="room-media">
              <img src={room.image} alt={room.name} loading="lazy" />
              <button
                type="button"
                onClick={() => hotelMode && onToggleAvailability(room.id)}
                className="availability-pill"
                style={{
                  color: room.available ? '#166534' : '#991b1b',
                  background: room.available ? 'rgba(255,255,255,0.92)' : 'rgba(254,226,226,0.95)',
                  cursor: hotelMode ? 'pointer' : 'default',
                  border: hotelMode ? '1.5px dashed currentColor' : 'none'
                }}
              >
                <span className="availability-dot" style={{ background: room.available ? '#22c55e' : '#ef4444' }} />
                {room.available ? 'Disponible' : 'Complet'}
                {hotelMode && ' ⇄'}
              </button>
            </div>

            <div className="room-details">
              <div>
                <p className="room-type">{room.categoryLabel}</p>
                <h3>{room.name}</h3>
              </div>
              <div className="room-price">
                <strong>{room.pricePerNight} DH</strong>
                <span>/ nuit</span>
              </div>
            </div>

            <div className="room-meta">
              <span><Maximize2 size={14} /> {room.size}</span>
              <span><BedDouble size={14} /> {room.beds}</span>
              <span><Users size={14} /> Jusqu'à {room.guests} pers.</span>
            </div>

            <button
              type="button"
              className="text-button"
              disabled={!room.available}
              onClick={() => onSelectRoom(room)}
              style={{ opacity: room.available ? 1 : 0.5, cursor: room.available ? 'pointer' : 'not-allowed' }}
            >
              {room.available ? `Réserver ${room.name}` : 'Complet pour le moment'}
              {room.available && <ArrowRight size={16} />}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
