import { Link } from "react-router-dom";
import Card from "../components/Card.jsx";
import { articles, heroPhotos, hotels, sites } from "../data.js";

export default function Home() {
  const featuredArticle = articles[0];
  const featuredSites = [sites.find((site) => site.id === "s3"), sites.find((site) => site.id === "s7"), sites.find((site) => site.id === "s1")];
  return (
    <>
      <section className="home-hero wrap">
        <div className="hero-copy">
          <p className="eyebrow">Bienvenue au Togo</p>
          <h1>HorizonTogo vous invite à explorer les plus belles destinations du pays.</h1>
          <p>Trouvez où dormir, où manger et vivez des expériences inoubliables.</p>
          <div className="row">
            <Link className="btn" to="/connexion">Se connecter</Link>
            <Link className="text-link" to="/inscription">S'inscrire</Link>
          </div>
        </div>
        <div className="hero-mosaic" aria-label="Quelques paysages et expériences du Togo">
          {heroPhotos.map((photo, index) => (
            <img key={photo.alt} src={photo.img} alt={photo.alt} className={`mosaic-${index + 1}`} />
          ))}
        </div>
      </section>
      <section className="wrap sec home-section">
        <div className="section-heading"><h2>Destinations populaires</h2></div>
        <div className="grid destination-grid">{featuredSites.map((site) => <Card key={site.id} item={site} />)}</div>
        <div className="center-action"><Link className="btn" to="/sites">Voir toutes les destinations</Link></div>
      </section>
      <section className="wrap sec stay-feature">
        <div className="stay-copy">
          <h2>Hôtels & Restaurants</h2>
          <p>Reposez-vous, savourez, recommencez.</p>
          <p>Trouvez les meilleurs hébergements et restaurants selon vos envies : hôtels confortables, auberges locales et gastronomie togolaise à ne pas manquer.</p>
          <div className="row">
            <Link className="btn" to="/hotels-restaurants?type=restaurant">Découvrir les restaurants</Link>
            <Link className="btn ghost" to="/hotels-restaurants?type=hotel">Découvrir les hôtels</Link>
          </div>
        </div>
        <div className="stay-photos">
          {hotels.slice(0, 4).map((item) => <img key={item.id} src={item.img} alt={item.name} loading="lazy" />)}
        </div>
      </section>
      <section className="wrap sec home-blog">
        <div className="section-heading"><h2>Blogs & Inspirations</h2></div>
        <Link to="/blog" className="featured-article">
          <div className="featured-images">
            <img src={featuredArticle.img} alt="" loading="lazy" />
            <img src={featuredArticle.secondaryImg} alt="" loading="lazy" />
          </div>
          <h3>{featuredArticle.title}</h3>
          <p>{featuredArticle.excerpt}</p>
          <span className="btn">Lire l'article</span>
        </Link>
        <div className="grid article-teasers">
          {articles.slice(1).map((article) => (
            <Link key={article.id} to="/blog" className="teaser-card">
              <span className="eyebrow">{article.cat}</span>
              <img src={article.img} alt="" loading="lazy" />
              <h3>{article.title}</h3>
              <span className="text-link">Lire l'article →</span>
            </Link>
          ))}
        </div>
        <div className="center-action"><Link className="btn" to="/blog">Voir tous les articles</Link></div>
      </section>
      <section className="wrap sec home-about">
        <div>
          <h2>À propos d’HorizonTogo</h2>
          <p><strong>HorizonTogo</strong> est une plateforme touristique dédiée à la promotion des merveilles du Togo.</p>
          <p>Nous facilitons votre voyage en regroupant les meilleurs sites, hébergements et restaurants du pays.</p>
          <Link to="/a-propos" className="btn">En savoir plus</Link>
        </div>
        <img src={hotels[0].img} alt="Vue d'un établissement au Togo" loading="lazy" />
      </section>
      <section className="cta">
        <h2>Une question, une suggestion ?</h2>
        <p>Notre équipe se fera un plaisir de vous répondre et de vous aider à planifier votre séjour.</p>
        <Link to="/a-propos#avis" className="btn light">Écrivez-nous</Link>
      </section>
    </>
  );
}
