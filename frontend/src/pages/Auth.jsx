import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../store.jsx";
import { heroPhotos } from "../data.js";

export default function Auth({ mode }) {
  const signup = mode === "signup";
  const { setUser, notify } = useStore();
  const nav = useNavigate();
  const [f, setF] = useState({ name: "", email: "", phone: "", password: "", confirmation: "", accepted: false });
  const [err, setErr] = useState("");
  const set = (key) => (event) => setF((current) => ({ ...current, [key]: event.target.type === "checkbox" ? event.target.checked : event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    setErr("");
    if (f.password.length < 6) {
      setErr("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }
    if (signup && f.password !== f.confirmation) {
      setErr("Les mots de passe ne correspondent pas.");
      return;
    }
    if (signup && !f.accepted) {
      setErr("Veuillez accepter les conditions d'utilisation.");
      return;
    }
    setUser({ name: f.name || f.email.split("@")[0], email: f.email, phone: f.phone, country: "Togo", lang: "Français", offers: true, bookingAlerts: true, privateProfile: false });
    notify(signup ? "Compte créé pour cette démonstration." : "Connexion de démonstration réussie.");
    nav("/compte");
  };

  return (
    <div className={`auth-page ${signup ? "signup" : "login"}`}>
      <aside className="auth-visual" style={{ backgroundImage: `linear-gradient(180deg,rgba(8,35,25,.08),rgba(8,35,25,.72)),url("${heroPhotos[signup ? 1 : 0].img}")` }}>
        <Link className="auth-brand" to="/" aria-label="Retour à l'accueil">Horizon<span>Togo</span></Link>
        <div>
          <p className="eyebrow">Explorez, réservez et partagez</p>
          <h2>Rejoignez HorizonTogo</h2>
          <p>Préparez vos prochaines découvertes, du littoral aux montagnes.</p>
        </div>
      </aside>
      <main className="auth-panel">
        <form className="auth-form" onSubmit={submit}>
          <p className="eyebrow">{signup ? "Bienvenue" : "Content de vous revoir"}</p>
          <h1>{signup ? "Créez votre compte" : "Connexion"}</h1>
          <p className="auth-description">{signup ? "C'est rapide et gratuit. Commencez votre aventure dès aujourd'hui." : "Connectez-vous pour retrouver vos réservations et vos lieux favoris."}</p>
          {signup && (
            <label>Nom complet<input name="name" autoComplete="name" required value={f.name} onChange={set("name")} placeholder="Votre nom complet" /></label>
          )}
          <label>Adresse e-mail<input name="email" type="email" autoComplete="email" required value={f.email} onChange={set("email")} placeholder="vous@exemple.com" /></label>
          {signup && (
            <label>Numéro de téléphone<input name="tel" type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} placeholder="+228 90 00 00 00" /></label>
          )}
          <label>Mot de passe<input name="password" type="password" autoComplete={signup ? "new-password" : "current-password"} required minLength="6" value={f.password} onChange={set("password")} placeholder="Au moins 6 caractères" /></label>
          {signup && (
            <>
              <label>Confirmer le mot de passe<input name="confirmation" type="password" autoComplete="new-password" required value={f.confirmation} onChange={set("confirmation")} placeholder="Retapez votre mot de passe" /></label>
              <label className="checkbox-label"><input type="checkbox" checked={f.accepted} onChange={set("accepted")} />J'accepte les conditions d'utilisation.</label>
            </>
          )}
          {err && <p className="error" role="alert">{err}</p>}
          <button className="btn auth-submit">{signup ? "Créer mon compte" : "Se connecter"}</button>
          <p className="auth-switch">
            {signup ? "Tu as déjà un compte ?" : "Pas de compte ?"}
            <Link to={signup ? "/connexion" : "/inscription"}>{signup ? "Se connecter" : "S'inscrire"}</Link>
          </p>
          <p className="demo-note">Démonstration : les informations sont enregistrées uniquement dans ce navigateur. Aucun service d'authentification n'est connecté.</p>
        </form>
      </main>
    </div>
  );
}
