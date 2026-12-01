import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle, Users, X } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/hotel';

function formatDate(date) {
  return date.toISOString().slice(0, 10);
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

const today = new Date();

export default function BookingDialog({ rooms, searchResult, selectedRoom, onClose }) {
  const availableRooms = rooms.filter((r) => r.available);
  const [checkin, setCheckin] = useState(searchResult?.checkin || formatDate(addDays(today, 1)));
  const [checkout, setCheckout] = useState(searchResult?.checkout || formatDate(addDays(today, 3)));
  const [guests, setGuests] = useState(searchResult?.guests || '2 Adultes');
  const [chosenId, setChosenId] = useState(selectedRoom?.id || availableRooms[0]?.id || rooms[0].id);
  const [breakfast, setBreakfast] = useState(true);

  useEffect(() => {
    if (selectedRoom) setChosenId(selectedRoom.id);
    if (searchResult) {
      setCheckin(searchResult.checkin);
      setCheckout(searchResult.checkout);
      setGuests(searchResult.guests);
    }
  }, [selectedRoom, searchResult]);

  useEffect(() => {
    if (!searchResult && !selectedRoom) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchResult, selectedRoom, onClose]);

  if (!searchResult && !selectedRoom) return null;

  const room = selectedRoom || rooms.find((r) => r.id === chosenId) || availableRooms[0] || rooms[0];
  const nights = Math.max(1, Math.round((new Date(checkout) - new Date(checkin)) / (1000 * 60 * 60 * 24)) || 1);
  const isSuite = room.category === 'suite';
  const breakfastCost = !isSuite && breakfast ? nights * 120 : 0;
  const total = nights * room.pricePerNight + breakfastCost;

  const waText = `Bonjour Hôtel Rihab Rabat ! Je souhaite réserver en direct :\n• Chambre : ${room.name} (${room.pricePerNight} DH/nuit)\n• Arrivée : ${checkin} → Départ : ${checkout} (${nights} nuits)\n• Voyageurs : ${guests}\n• Petit-déjeuner : ${isSuite || breakfast ? 'Inclus' : 'Sans'}\n• Total estimé : ${total} DH\nMerci de confirmer la disponibilité.`;

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Fermer"><X size={18} /></button>
        <div className="dialog-icon"><CheckCircle size={26} /></div>
        <p className="dialog-kicker">{selectedRoom ? `${room.categoryLabel} · Disponible` : `${availableRooms.length} catégories disponibles`}</p>
        <h2 id="dialog-title">{selectedRoom ? room.name : 'Choisissez votre chambre'}</h2>

        {selectedRoom ? (
          <img className="dialog-car" src={room.image} alt={room.name} />
        ) : (
          <div style={{ margin: '14px 0' }}>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 650, color: 'var(--text-muted)', marginBottom: '6px' }}>
              Chambre / Suite disponible
            </label>
            <select
              value={chosenId}
              onChange={(e) => setChosenId(e.target.value)}
              style={{ width: '100%', padding: '12px 14px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface)', fontSize: '14px', fontWeight: 600 }}
            >
              {availableRooms.map((item) => (
                <option key={item.id} value={item.id}>{item.name} — {item.pricePerNight} DH/nuit ({item.size})</option>
              ))}
            </select>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '12px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: 650, color: 'var(--text-muted)', marginBottom: '4px' }}>
              <Calendar size={12} style={{ verticalAlign: 'middle', marginRight: '4px' }} />Arrivée
            </label>
            <input type="date" min={formatDate(today)} value={checkin} onChange={(e) => setCheckin(e.target.value)} style={{ width: '100%', padding: '9px 10px', borderRadius: '10px', border: '1px solid var(--line)', fontSize: '13px', fontWeight: 600 }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: 650, color: 'var(--text-muted)', marginBottom: '4px' }}>
              <Calendar size={12} style={{ verticalAlign: 'middle', marginRight: '4px' }} />Départ
            </label>
            <input type="date" min={checkin} value={checkout} onChange={(e) => setCheckout(e.target.value)} style={{ width: '100%', padding: '9px 10px', borderRadius: '10px', border: '1px solid var(--line)', fontSize: '13px', fontWeight: 600 }} />
          </div>
        </div>

        {!isSuite && (
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>
            <input type="checkbox" checked={breakfast} onChange={(e) => setBreakfast(e.target.checked)} />
            Ajouter le petit-déjeuner (+120 DH / nuit)
          </label>
        )}

        <div className="dialog-summary">
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
            <span><Users size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} />Voyageurs</span>
            <strong style={{ color: 'var(--text)' }}>{guests}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
            <span>Séjour ({room.pricePerNight} DH × {nights} nuits)</span>
            <strong style={{ color: 'var(--accent-deep)', fontSize: '17px' }}>{total} DH</strong>
          </div>
        </div>

        <a className="dialog-action" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`} target="_blank" rel="noopener noreferrer">
          Confirmer sur WhatsApp
        </a>
      </div>
    </div>
  );
}
