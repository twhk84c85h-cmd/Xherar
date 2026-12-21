import { useMemo, useState } from "react";
import { Search, Play, Menu, X, Flame, Clock3, Clapperboard } from "lucide-react";

const categories = ["Alle", "Dokumentation", "Gaming", "Technik", "Musik", "Lifestyle"];
const videos = [
  { id: 1, title: "Die Zukunft der Technologie", category: "Technik", creator: "XGERAR Studio", duration: "12:48", views: "24.5K", color: "violet", tag: "ANGEBOTEN" },
  { id: 2, title: "Gaming: Die besten Welten", category: "Gaming", creator: "LevelUp", duration: "18:21", views: "18.2K", color: "blue", tag: "TRENDING" },
  { id: 3, title: "Hinter den Kulissen der Musik", category: "Musik", creator: "SoundLab", duration: "09:36", views: "12.8K", color: "orange", tag: "" },
  { id: 4, title: "Eine Reise durch unbekannte Orte", category: "Dokumentation", creator: "FrameStories", duration: "21:04", views: "9.7K", color: "green", tag: "" },
  { id: 5, title: "Setup Tour: Clean Desk", category: "Technik", creator: "DeskCulture", duration: "14:10", views: "8.1K", color: "pink", tag: "" },
  { id: 6, title: "Kreativität im Alltag", category: "Lifestyle", creator: "Mika Creates", duration: "07:52", views: "6.4K", color: "gold", tag: "" }
];

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Alle");
  const [selected, setSelected] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const filtered = useMemo(() => videos.filter(v =>
    (category === "Alle" || v.category === category) &&
    `${v.title} ${v.creator} ${v.category}`.toLowerCase().includes(query.toLowerCase())
  ), [query, category]);

  return <div className="app">
    <header className="topbar">
      <a className="brand" href="#" onClick={() => setSelected(null)}><img src="/logo.svg" alt="XGERAR" /></a>
      <nav className={menuOpen ? "nav open" : "nav"}>
        <a href="#discover" onClick={() => setMenuOpen(false)}>Entdecken</a>
        <a href="#trending" onClick={() => setMenuOpen(false)}>Trending</a>
        <a href="#categories" onClick={() => setMenuOpen(false)}>Kategorien</a>
      </nav>
      <label className="search"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Videos suchen..." /></label>
      <button className="menu-button" aria-label="Menü" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="discover">
        <div className="hero-content">
          <span className="eyebrow"><span className="live-dot"/> DEIN VIDEO-UNIVERSUM</span>
          <h1>ENTDECKE.<br/><em>ERLEBE.</em><br/>XGERAR.</h1>
          <p>Finde spannende Videos, neue Perspektiven und Inhalte, die dich inspirieren.</p>
          <a className="primary-button" href="#trending"><Play size={17} fill="currentColor"/> Videos entdecken</a>
        </div>
        <div className="hero-art"><div className="hero-ring ring-one"/><div className="hero-ring ring-two"/><div className="hero-play"><Play size={48} fill="currentColor"/></div><span className="art-label">PLAY YOUR WORLD</span></div>
      </section>

      <section className="section" id="trending">
        <div className="section-heading"><div><span className="section-kicker"><Flame size={15}/> IM FOKUS</span><h2>Trending <em>Videos</em></h2></div><span className="muted">Ausgewählte Inhalte</span></div>
        <div className="category-row" id="categories">{categories.map(c => <button key={c} className={category === c ? "chip active" : "chip"} onClick={() => setCategory(c)}>{c}</button>)}</div>
        {filtered.length ? <div className="video-grid">{filtered.map(v => <article className="video-card" key={v.id} onClick={() => setSelected(v)}>
          <div className={`thumbnail ${v.color}`}><div className="thumb-shape"/><span className="duration">{v.duration}</span>{v.tag && <span className="tag">{v.tag}</span>}<span className="play-overlay"><Play fill="currentColor"/></span></div>
          <div className="video-info"><div><span className="video-category">{v.category}</span><h3>{v.title}</h3><p>{v.creator} <span>·</span> {v.views} Aufrufe</p></div><button className="more" aria-label="Video öffnen">↗</button></div>
        </article>)}</div> : <div className="empty">Keine Videos gefunden. Versuche einen anderen Suchbegriff.</div>}
      </section>

      <section className="feature-strip"><div className="feature-icon"><Clapperboard/></div><div><h2>Dein nächstes Lieblingsvideo wartet.</h2><p>Entdecke regelmäßig neue Inhalte aus verschiedenen Kategorien.</p></div><a href="#discover">Jetzt entdecken ↗</a></section>
    </main>
    <footer><img src="/logo.svg" alt="XGERAR"/><span>© 2026 XGERAR. Alle Rechte vorbehalten.</span><span className="footer-note">Demo-Portal · Beispielinhalte</span></footer>

    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="modal" onClick={e => e.stopPropagation()}><button className="close" onClick={() => setSelected(null)}><X/></button><div className={`modal-player ${selected.color}`}><div className="player-message"><Play size={42} fill="currentColor"/><b>Demo-Player</b><span>Hier kannst du später eigene, rechtmäßig eingebundene Videos einsetzen.</span></div></div><span className="video-category">{selected.category}</span><h2>{selected.title}</h2><p>{selected.creator} · {selected.views} Aufrufe</p></div></div>}
  </div>;
}
export default App;