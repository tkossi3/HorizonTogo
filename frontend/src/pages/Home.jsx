import { Link } from "react-router-dom";
import Card from "../components/Card.jsx";
import { hotels, sites, articles } from "../data.js";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>Découvrez le Togo, du littoral aux montagnes</h1>
          <p>Hôtels, tables, sites historiques et récits de voyageurs : tout pour préparer votre séjour.</p>
          <div className="row">
            <Link className="btn light" to="/sites">Explorer les destinations</Link>
            <Link className="btn ghost light" to="/hotels-restaurants">Trouver où dormir</Link>
          </div>
        </div>
      </section>
      <section className="wrap sec">
        <h2>Destinations populaires</h2>
        <div className="grid">{sites.slice(0, 3).map((s) => <Card key={s.id} item={s} />)}</div>
      </section>
      <section className="wrap sec">
        <h2>Hôtels & restaurants</h2>
        <div className="grid">{hotels.slice(0, 3).map((h) => <Card key={h.id} item={h} />)}</div>
      </section>
      <section className="wrap sec">
        <h2>Blog & inspirations</h2>
        <div className="grid">
          {articles.slice(0, 3).map((a) => (
            <Link key={a.id} to="/blog" className="card card-body"><h3>{a.title}</h3><p className="muted">{a.cat}</p></Link>
          ))}
        </div>
      </section>
      <section className="cta">
        <h2>Une question, une suggestion ?</h2>
        <p>Dites-nous ce qui vous aiderait à mieux voyager.</p>
        <Link to="/a-propos" className="btn light">Écrivez-nous</Link>
      </section>
    </>
  );
}
