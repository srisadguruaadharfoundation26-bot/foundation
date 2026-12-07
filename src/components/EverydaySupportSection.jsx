import React from "react";

export default function EverydaySupportSection() {
  return (
    <section className="section everyday-support" id="everyday-support">
      <div className="section-head">
        <div>
          <span className="eyebrow">EVERYDAY SUPPORT</span>
          <h2>
            Care shaped
            <br />
            around <em>real life.</em>
          </h2>
        </div>
        <p>
          Support can look different for every person. Speak with the foundation
          to understand the care, arrangements, and availability for your
          situation.
        </p>
      </div>
      <div className="support-six-grid">
        <article className="support-item-card support-with-icon">
          <img className="support-card-icon" src="assets/client-update/assistance.webp" width="106" height="118" alt="" loading="lazy" decoding="async" />
          <h3>Day-to-day elder assistance</h3>
          <p>
            Practical support that helps elders feel comfortable, safe, and cared
            for through everyday routines.
          </p>
        </article>
        <article className="support-item-card support-with-icon">
          <img className="support-card-icon" src="assets/client-update/health.webp" width="106" height="118" alt="" loading="lazy" decoding="async" />
          <h3>Healthcare support</h3>
          <p>
            Care coordination and attention to health needs, with the family
            kept informed through the agreed arrangements.
          </p>
        </article>
        <article className="support-item-card support-with-icon">
          <img className="support-card-icon" src="assets/client-update/home.webp" width="106" height="118" alt="" loading="lazy" decoding="async" />
          <h3>Housekeeping and a clean stay</h3>
          <p>
            A clean, orderly environment contributes to comfort, dignity, and a
            reassuring sense of home.
          </p>
        </article>
        <article className="support-item-card support-with-icon">
          <img className="support-card-icon" src="assets/client-update/meals.webp" width="106" height="118" alt="" loading="lazy" decoding="async" />
          <h3>Regular meals and nutrition</h3>
          <p>
            Meals and nutrition are part of a stable daily rhythm. Ask the team
            about individual needs and arrangements.
          </p>
        </article>
        <article className="support-item-card support-with-icon">
          <img className="support-card-icon" src="assets/client-update/medicine.webp" width="106" height="118" alt="" loading="lazy" decoding="async" />
          <h3>Medicine assistance</h3>
          <p>
            Discuss medicine-related support and the information the foundation
            needs to plan care responsibly.
          </p>
        </article>
        <article className="support-item-card support-with-icon">
          <img className="support-card-icon" src="assets/client-update/community.webp" width="106" height="118" alt="" loading="lazy" decoding="async" />
          <h3>Companionship and social engagement</h3>
          <p>
            Conversation, community, and meaningful interaction help elders
            feel connected and valued.
          </p>
        </article>
      </div>
    </section>
  );
}
