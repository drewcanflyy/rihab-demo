import React from 'react';
import { Car, Check, Dumbbell, Sparkles, UtensilsCrossed } from 'lucide-react';

export default function Amenities() {
  return (
    <section className="experience-section" id="services">
      <div className="page-shell">
        <div className="experience-heading">
          <h2>Tout pour votre confort à Rabat.</h2>
          <p>
            Réservez directement avec l'Hôtel Rihab pour profiter des meilleurs tarifs et d'un accueil personnalisé 24h/24.
          </p>
        </div>

        <div className="experience-grid">
          <div className="experience-tile experience-main">
            <div className="tile-icon">
              <Sparkles size={24} />
            </div>
            <div>
              <h3>Meilleur tarif garanti en direct.</h3>
              <p>
                En réservant sans intermédiaire, vous évitez les commissions des plateformes et profitez de conditions flexibles directement avec la réception.
              </p>
            </div>
            <div className="price-demo" aria-hidden="true">
              <span>Tarif direct à partir de</span>
              <strong>550 DH/nuit</strong>
              <div>
                <Check size={16} /> Parking & Wi-Fi inclus
              </div>
            </div>
          </div>

          <div className="experience-tile experience-dark">
            <UtensilsCrossed size={28} />
            <h3>Restaurant Sky Garden</h3>
            <p>
              Cuisine raffinée au dernier étage avec vue panoramique sur Rabat, bar lounge et petit-déjeuner gourmand.
            </p>
          </div>

          <div className="experience-tile experience-accent">
            <Car size={28} />
            <h3>Parking gratuit & Borne EV</h3>
            <p>
              Stationnement privé sécurisé sans supplément, équipé d'une borne de recharge pour véhicules électriques.
            </p>
          </div>

          <div className="experience-tile experience-wide">
            <div>
              <Dumbbell size={28} style={{ color: 'var(--accent)' }} />
              <h3>Bien-être, Fitness & Salles de réunion.</h3>
            </div>
            <p>
              Salle de massage, espace fitness et salles équipées pour vos séminaires et déplacements professionnels au cœur du quartier Hassan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
