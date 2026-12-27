const messages = [
  "Tu avances à ton rythme, et chaque petit pas compte. Prends soin de toi aujourd’hui. 💗",
  "Tu n’as pas besoin de tout réussir d’un coup. Une étape après l’autre, tu construis ton chemin. 🌷",
  "Même les journées lentes font partie du progrès. Sois douce avec toi-même. ✨",
  "Tu as le droit de souffler, de recommencer et d’être fière de toi. 💕"
];
function dailyMessage() {
  const start = new Date(new Date().getFullYear(), 0, 0).getTime();
  const day = Math.floor((Date.now() - start) / 86400000);
  return messages[day % messages.length];
}
export default function HomePage() {
  const exam = new Date("2027-01-07T00:00:00");
  const today = new Date();
  const days = Math.max(0, Math.ceil((exam.getTime() - new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime()) / 86400000));
  return <div className="shell">
    <aside className="side"><div className="brand">CADENCE</div><div className="tag">Mon espace. Mes études. Ma progression.</div><nav className="nav"><a href="#">Accueil</a><a href="#">Université</a><a href="#">Bibliothèque</a><a href="#">Révisions</a><a href="#">Planning</a><a href="#">Résultats</a><a href="#">Espace personnel</a><a href="#">Paramètres</a></nav></aside>
    <main><div className="top"><div><div className="eyebrow">DIMANCHE 27 DÉCEMBRE 2026</div><h2>Bonjour 🌸</h2></div><button type="button">Apparence</button></div>
      <section className="welcome"><div className="eyebrow">UN PETIT MOT POUR TOI</div><h1>Bienvenue dans ton espace.</h1><p>{dailyMessage()}</p></section>
      <div className="cards"><section className="card"><div className="eyebrow">PROCHAIN CONCOURS</div><h2>7 janvier 2027</h2><p className="muted">Concours S1 · LAS SSS</p><strong>{days} jours restants</strong></section>
      <section className="card"><div className="eyebrow">TON ESPACE</div><h2>On avance ensemble.</h2><p className="muted">Tes cours, tes révisions et tes progrès réunis au même endroit.</p></section></div>
    </main>
  </div>;
}