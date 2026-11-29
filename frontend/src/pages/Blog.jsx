import { useState } from "react";
import { articles } from "../data.js";
import { useStore } from "../store.jsx";

export default function Blog() {
  const cats = [...new Set(articles.map((article) => article.cat))];
  const [cat, setCat] = useState("Toutes");
  const [saved, setSaved] = useState([]);
  const { notify } = useStore();
  const visibleArticles = articles.filter((article) => cat === "Toutes" || article.cat === cat);

  const submitStory = (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    notify("Merci ! Votre proposition a bien été prise en compte.");
  };

  return (
    <>
      <div className="blog-layout">
        <aside className="blog-sidebar">
          <h2>Catégories</h2>
          <button className={cat === "Toutes" ? "blog-category active" : "blog-category"} onClick={() => setCat("Toutes")}>Toutes les histoires</button>
          {cats.map((category, index) => (
            <button key={category} className={cat === category ? "blog-category active" : "blog-category"} onClick={() => setCat(category)}>
              <span aria-hidden="true">{["♧", "♙", "♨", "⌁"][index]}</span>{category}
            </button>
          ))}
        </aside>
        <main className="blog-content">
          <div className="section-heading">
            <h1>Blog & Inspirations</h1>
            <p>Voyagez dans les histoires, les lieux et les saveurs du Togo.</p>
          </div>
          {visibleArticles.map((article) => {
            const isSaved = saved.includes(article.id);
            return (
              <article key={article.id} className="blog-article">
                <h2 className="blog-article-category"><span aria-hidden="true">✦</span> Catégorie : {article.cat}</h2>
                <div className="blog-article-card">
                  <div className="blog-article-images">
                    <img src={article.img} alt="" loading="lazy" />
                    {article.secondaryImg && <img src={article.secondaryImg} alt="" loading="lazy" />}
                  </div>
                  <h3>{article.title}</h3>
                  <p className="blog-intro">{article.excerpt}</p>
                  <p className="blog-meta">{article.read} min de lecture · Équipe HorizonTogo</p>
                  <div className="blog-sections">
                    {article.sections.map(([heading, text]) => (
                      <section key={heading}>
                        <h4>{heading}</h4>
                        <p>{text}</p>
                      </section>
                    ))}
                  </div>
                  <div className="blog-article-actions">
                    <button
                      type="button"
                      className={isSaved ? "save-article saved" : "save-article"}
                      aria-pressed={isSaved}
                      aria-label={isSaved ? "Retirer des articles enregistrés" : "Enregistrer l'article"}
                      onClick={() => setSaved((items) => isSaved ? items.filter((id) => id !== article.id) : [...items, article.id])}
                    >{isSaved ? "♥" : "♡"}</button>
                    <span>Équipe HorizonTogo</span>
                    <button className="btn" type="button" onClick={() => notify("Les commentaires seront bientôt disponibles.")}>Ajouter un avis</button>
                  </div>
                </div>
              </article>
            );
          })}
          <p className="pagination" aria-live="polite">{visibleArticles.length} récit{visibleArticles.length === 1 ? "" : "s"} à découvrir</p>
        </main>
      </div>
      <section className="contributor">
        <div className="contributor-copy">
          <p className="eyebrow">Devenez contributeur</p>
          <h2>Vous souhaitez partager votre expérience ?</h2>
          <p>Si vous avez des histoires, des photos ou des idées d'articles sur le Togo, rejoignez notre communauté de voyageurs.</p>
        </div>
        <form className="contributor-form" onSubmit={submitStory}>
          <label>Nom<input name="name" autoComplete="name" placeholder="Votre nom" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" placeholder="Votre adresse e-mail" required /></label>
          <label>Sujet de l'article<input name="subject" placeholder="Sujet de votre article" required /></label>
          <label>Votre message<textarea name="message" rows="3" placeholder="Racontez-nous votre idée" required /></label>
          <label>Joindre un fichier<input name="attachment" type="file" accept="image/*,.pdf,.doc,.docx" /></label>
          <button className="btn light" type="submit">Envoyer ma proposition</button>
          <small>Nous examinerons votre proposition et vous répondrons dès que possible.</small>
        </form>
      </section>
    </>
  );
}
