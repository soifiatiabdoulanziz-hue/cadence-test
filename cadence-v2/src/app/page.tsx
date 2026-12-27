"use client";

import { useEffect, useMemo, useState } from "react";

const palettes = [
  { id: "cerise", name: "Cherry Burgundy", colors: ["#421225", "#792342", "#b94c70", "#f7dce5"] },
  { id: "lavande", name: "Lavender Dream", colors: ["#34254f", "#7054a0", "#aa91d2", "#eee6fa"] },
  { id: "prune", name: "Midnight Purple", colors: ["#211a3d", "#49366f", "#8067b6", "#e7e0f7"] },
  { id: "bois", name: "Rosewood", colors: ["#492b32", "#89515b", "#bd8790", "#f2e3e5"] },
  { id: "choco", name: "Chocolate Cream", colors: ["#3c281f", "#79523c", "#b58a6b", "#f0e2d3"] },
  { id: "ocean", name: "Ocean Blue", colors: ["#12364b", "#276783", "#68a7bd", "#dceef3"] },
  { id: "forest", name: "Emerald Forest", colors: ["#173c34", "#397767", "#7bb3a1", "#e0f0e9"] },
  { id: "mono", name: "Monochrome", colors: ["#202124", "#55585d", "#a4a7ad", "#eceef0"] }
];
const messages = [
  "Tu avances à ton rythme, et chaque petit pas compte. Prends soin de toi aujourd’hui. 💗",
  "Tu n’as pas besoin de tout réussir d’un coup. Une étape après l’autre, tu construis ton chemin. 🌷",
  "Même les journées lentes font partie du progrès. Sois douce avec toi-même. ✨",
  "Tu as le droit de souffler, de recommencer et d’être fière de toi. 💕"
];

export default function HomePage() {
  const [palette, setPalette] = useState("cerise");
  const [mode, setMode] = useState("light");
  const [showAppearance, setShowAppearance] = useState(false);
  useEffect(() => {
    const savedPalette = localStorage.getItem("cadence-palette");
    const savedMode = localStorage.getItem("cadence-mode");
    if (savedPalette && palettes.some((item) => item.id === savedPalette)) setPalette(savedPalette);
    if (savedMode === "dark" || savedMode === "light") setMode(savedMode);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.palette = palette;
    document.documentElement.dataset.mode = mode;
    localStorage.setItem("cadence-palette", palette);
    localStorage.setItem("cadence-mode", mode);
  }, [palette, mode]);

  const today = new Date();
  const dateLabel = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(today);
  const exam = new Date("2027-01-07T00:00:00");
  const days = Math.max(0, Math.ceil((exam.getTime() - new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime()) / 86400000));
  const message = useMemo(() => messages[Math.floor((Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) - Date.UTC(today.getFullYear(), 0, 1)) / 86400000) % messages.length], [today.getDate(), today.getMonth(), today.getFullYear()]);
  const activePalette = palettes.find((item) => item.id === palette) ?? palettes[0];

  return <div className="shell">
    <aside className="side">
      <div className="brand">CADENCE<span>✦</span></div><div className="tag">Mon espace. Mes études. Ma progression.</div>
      <nav className="nav"><a className="active" href="#accueil">⌂　Accueil</a><a href="#universite">▤　Université</a><a href="#bibliotheque">▣　Bibliothèque</a><a href="#revisions">✎　Révisions</a><a href="#planning">▦　Planning</a><a href="#resultats">◷　Résultats</a><a href="#personnel">♡　Espace personnel</a><a href="#parametres">⚙　Paramètres</a></nav>
      <div className="side-note">Un pas après l’autre. 🌷</div>
    </aside>
    <main id="accueil">
      <header className="top"><div><div className="eyebrow">{dateLabel.toLocaleUpperCase("fr-FR")}</div><h2>Bonjour 🌸</h2></div><button className="appearance-button" onClick={() => setShowAppearance(!showAppearance)} aria-expanded={showAppearance}>◐ Apparence</button></header>
      {showAppearance && <section className="appearance card"><div className="appearance-head"><div><div className="eyebrow">PERSONNALISATION</div><h3>Ton univers, tes couleurs</h3></div><button onClick={() => setShowAppearance(false)} aria-label="Fermer">✕</button></div><div className="mode-row"><span>Thème</span><div className="mode-buttons"><button className={mode === "light" ? "selected" : ""} onClick={() => setMode("light")}>☀ Clair</button><button className={mode === "dark" ? "selected" : ""} onClick={() => setMode("dark")}>☾ Sombre</button></div></div><div className="palette-grid">{palettes.map((item) => <button key={item.id} className={palette === item.id ? "palette-option chosen" : "palette-option"} onClick={() => setPalette(item.id)}><span className="swatches">{item.colors.map((color) => <i key={color} style={{ background: color }} />)}</span><span>{item.name}</span>{palette === item.id && <b>✓</b>}</button>)}</div></section>}
      <section className="welcome"><div className="eyebrow">UN PETIT MOT POUR TOI</div><h1>Bienvenue dans ton espace.</h1><p>{message}</p></section>
      <div className="section-title"><div><div className="eyebrow">TON ESPACE ÉTUDIANT</div><h2>On avance ensemble.</h2></div><span className="soft-pill">L1 · LAS SSS</span></div>
      <div className="cards"><section className="card exam-card"><div className="eyebrow">PROCHAIN CONCOURS</div><h2>7 janvier 2027</h2><p className="muted">Concours S1 · LAS SSS</p><div className="countdown"><strong>{days}</strong><span>jours restants</span></div></section>
      <section className="card"><div className="eyebrow">TON OBJECTIF</div><h2>Une étape à la fois.</h2><p className="muted">Tes cours, tes révisions et tes progrès réunis au même endroit. Tu pourras bientôt organiser tes séances ici.</p><div className="progress-track"><span /></div><small className="muted">Ton suivi apparaîtra lorsque tu auras ajouté tes chapitres.</small></section></div>
      <footer>CADENCE · Ton rythme compte. 💗</footer>
    </main>
  </div>;
}