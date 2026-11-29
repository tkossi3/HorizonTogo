import { useState } from "react";
import { hotels, partners, team } from "../data.js";
import { useStore } from "../store.jsx";

export default function About() {
  const { notify } = useStore();
  const [submitted, setSubmitted] = useState(false);

  const submitReview = (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
    notify("Votre avis a été enregistré dans cette démonstration.");
  };

  return (
    <>
      <div className="wrap about-page">
        <div className="section-heading"><h1>À propos</h1></div>
        <section className="about-intro">
          <div className="about-mark" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="58" fill="#e2f5ff" />
              <circle cx="42" cy="40" r="17" fill="#f3b84b" />
              <path d="M5 81 42 37l21 28 16-21 36 42v25H5z" fill="#0d4f7c" />
              <path d="m22 82 20-23 13 18 17-24 23 30z" fill="#fff" />
              <path d="M4 92q35-20 62-4t50-2v30H4z" fill="#3aa66a" />
            </svg>
          </div>
          <p><strong>Horizon Togo</strong> est une plateforme dédiée à la découverte du pays : sites touristiques, hébergements et restaurants locaux. Nous vous aidons à choisir une destination, à réserver votre séjour et à organiser vos sorties.</p>
          <p>Portée par une équipe passionnée, la plateforme met en valeur les lieux, les savoir-faire et les acteurs locaux du tourisme togolais, pour offrir aux voyageurs une expérience conviviale, authentique et responsable.</p>
        </section>

        <section className="about-section">
          <div className="section-heading"><h2>Notre Équipe</h2></div>
          <div className="grid team-grid">
            {team.map((member) => (
              <article className="profile-card" key={member.name}>
                <img src={member.img} alt={member.name} loading="lazy" />
                <h3>{member.name}</h3>
                <p>{member.role}</p>
                <a className="btn" href="#avis">Nous contacter</a>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section">
          <div className="section-heading"><h2>Nos Collaborateurs</h2></div>
          <div className="grid partner-grid">
            {hotels.map((partner) => (
              <article className="partner-card" key={partner.id}>
                <img src={partner.img} alt="" loading="lazy" />
                <h3>{partner.name}</h3>
                <a className="btn" href="#avis">Nous contacter</a>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section">
          <div className="section-heading"><h2>Nos Partenariats</h2></div>
          <div className="grid partnership-grid">
            {partners.map((partner) => (
              <article className="partnership-card" key={partner.name}>
                <img src={partner.img} alt="" loading="lazy" />
                <h3>{partner.name}</h3>
                <a className="btn" href="#avis">Nous contacter</a>
              </article>
            ))}
          </div>
        </section>
        <div className="section-heading about-review-heading"><h2>Donner son avis</h2></div>
      </div>

      <section id="avis" className="feedback-section">
        <div className="feedback-copy">
          <h2>Vous souhaitez partager votre avis avec nous ?</h2>
          <p>Si vous avez des propositions pour notre amélioration, des partenariats à nous proposer, des avis à partager, des dysfonctionnements à signaler ? N'hésitez pas à nous transmettre vos avis.</p>
          <p>Votre avis compte, <strong>merci !</strong></p>
        </div>
        <form className="feedback-form" onSubmit={submitReview}>
          <label>Nom<input name="name" autoComplete="name" placeholder="Nom" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" placeholder="Adresse e-mail" required /></label>
          <label>Message<textarea name="message" rows="4" placeholder="Votre message" required /></label>
          <button className="btn light" type="submit">Envoyer mon avis</button>
          <small>{submitted ? "Merci pour votre retour." : "Mode démonstration : votre avis n'est pas transmis à un serveur."}</small>
        </form>
      </section>
    </>
  );
}
