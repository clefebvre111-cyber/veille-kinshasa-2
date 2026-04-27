import { useState, useCallback, useEffect } from "react";
import VeilleThematique from "./VeilleThematique";
import Entreprises from "./Entreprises";

const PROFILE = `
Nom : Céline Lefebvre
Formation :
- Thèse de doctorat en Sociologie (Rennes 2, en cours)
- Master 2 Situation de Handicap et Participation Sociale (EHESP)
- Master 1 Sociologie et développement social (Lille)
- DU Conception de projet interculturel et humanitaire

Expériences clés :
- Consultante, Handicap International (HI) — Kinshasa, juin-juil. 2025 (analyse stratégique projet Nurturing Care, capitalisation, recommandations)
- Manager, Délifrance RDC — Kinshasa, juil. 2024 - mai 2025 (équipe 32 personnes, gestion budgétaire, planification)
- Gestionnaire documentaire, Représentation permanente France/UE — Bruxelles, 2023-2024
- Assistante doctorante, Université catholique de Lille, 2014-2019 (recherche-action handicap, enseignement sociologie)
- Consultante, HI Lyon — 2014 (guide méthodologique mesure qualité de vie, outil SCOPEO)
- Stage, HI Lyon — 2013 (élaboration outil mesure qualité de vie)

Domaines d'expertise : handicap, inclusion, participation sociale, sociologie, santé publique, gestion de projet, coordination, suivi-évaluation, recherche-action, droits des personnes handicapées, gouvernance inclusive

Localisation actuelle : Kinshasa, RDC
Langues : Français (natif), Anglais (intermédiaire)
`;

const SOURCES = [
  { name: "ReliefWeb", url: "https://reliefweb.int/jobs?location=Kinshasa" },
  { name: "Mediacongo", url: "https://www.mediacongo.net/emplois.html" },
  { name: "NGO Jobs Africa", url: "https://ngojobsinafrica.com/?s=kinshasa" },
  { name: "Optioncarriere.cd", url: "https://www.optioncarriere.cd/emploi-dans-ong/Kinshasa" },
  { name: "Indeed RDC", url: "https://fr.indeed.com/q-ong-kinshasa,-rdc-emplois.html" },
  { name: "Coordination SUD", url: "https://www.coordinationsud.org/espace-emploi/" },
];

// Niveaux : "junior" = accessible maintenant, "intermediaire" = 2-3 ans, "senior" = cible long terme
// Statuts : "ouvert" = candidature possible maintenant, "ferme" = délai passé, "potentiel" = à surveiller / pas encore ouvert
const SAMPLE_JOBS = [
  // ── JUNIOR — accessibles maintenant ──
  {
    id: 1, title: "Program Associate — Inclusion & Protection sociale", org: "PNUD RDC",
    sector: "Agence ONU", type: "CDD", level: "junior", status: "ouvert", location: "Kinshasa", score: 93, surprise: false,
    deadline: "28 avr. 2026", source: "UNDP Jobs", url: "https://jobs.undp.org",
    why: "Grade NO-1/P1 accessible avec votre formation EHESP + terrain Kinshasa. Porte d'entrée idéale dans le système ONU avec promotion interne rapide.",
    tags: ["ONU", "inclusion", "junior"], pathway: "Vers Program Officer en 18 mois"
  },
  {
    id: 2, title: "Chargée de projet — Handicap & participation", org: "Handicap International",
    sector: "ONG internationale", type: "CDI", level: "junior", status: "ouvert", location: "Kinshasa", score: 96, surprise: false,
    deadline: "30 avr. 2026", source: "ReliefWeb", url: "https://reliefweb.int",
    why: "Deux missions HI déjà à votre actif — vous connaissez les équipes, les projets, le terrain. Position de force pour négocier.",
    tags: ["handicap", "HI", "terrain"], pathway: "Vers coordinatrice de programme en 2 ans"
  },
  {
    id: 3, title: "Assistante de programme — Gouvernance & droits", org: "UNICEF RDC",
    sector: "Agence ONU", type: "CDD", level: "junior", status: "ouvert", location: "Kinshasa", score: 82, surprise: false,
    deadline: "10 mai 2026", source: "UNICEF Jobs", url: "https://jobs.unicef.org",
    why: "Poste junior structurant dans une grande agence. Votre formation en droits et participation sociale est un atout direct.",
    tags: ["UNICEF", "droits", "gouvernance"], pathway: "Vers Program Officer P2 en 2 ans"
  },
  {
    id: 4, title: "Chargée de suivi-évaluation", org: "COOPI RDC",
    sector: "ONG internationale", type: "CDD", level: "junior", status: "ferme", location: "Kinshasa", score: 79, surprise: false,
    deadline: "20 avr. 2026", source: "NGO Jobs Africa", url: "https://ngojobsinafrica.com",
    why: "Votre mission HI 2025 (capitalisation, recommandations, livrables) est exactement ce que le suivi-évaluation demande. Poste concret et formateur.",
    tags: ["suivi-évaluation", "capitalisation"], pathway: "Vers chargée de programme en 18 mois",
    closedNote: "Délai passé — mais COOPI recrute régulièrement ce profil. Candidature spontanée recommandée."
  },
  {
    id: 5, title: "Consultante courte durée — Analyse contextuelle", org: "IRC / Save the Children",
    sector: "ONG internationale", type: "Consultance", level: "junior", status: "ouvert", location: "Kinshasa", score: 76, surprise: false,
    deadline: "Permanent", source: "ReliefWeb", url: "https://reliefweb.int",
    why: "Les missions courtes (1-3 mois) construisent rapidement votre réseau à Kinshasa et diversifient votre portfolio. Stratégie recommandée en parallèle.",
    tags: ["consultance", "réseau", "analyse"], pathway: "Tremplin vers postes longs terme"
  },
  {
    id: 6, title: "Chargée de communication & plaidoyer", org: "Light for the World RDC",
    sector: "ONG spécialisée", type: "CDI", level: "junior", status: "ouvert", location: "Kinshasa", score: 72, surprise: true,
    deadline: "15 mai 2026", source: "Mediacongo", url: "https://www.mediacongo.net/emplois.html",
    why: "Hors zone de confort — mais transformer de la connaissance complexe en récit accessible, c'est ce que vous faites naturellement. Votre thèse en est la preuve.",
    tags: ["plaidoyer", "communication", "handicap"], pathway: "Vers conseillère plaidoyer senior"
  },
  {
    id: 7, title: "Program Associate — Santé publique & inclusion", org: "OMS RDC",
    sector: "Agence ONU", type: "CDD", level: "junior", status: "ouvert", location: "Kinshasa", score: 70, surprise: false,
    deadline: "5 mai 2026", source: "WHO Jobs", url: "https://www.who.int/careers",
    why: "Votre Master EHESP est un signal fort pour l'OMS. Poste accessible et très valorisant pour la suite.",
    tags: ["OMS", "santé publique", "ONU"], pathway: "Vers Technical Officer en 3 ans"
  },

  // ── INTERMÉDIAIRE — dans 2-3 ans ──
  {
    id: 8, title: "Program Officer — Inclusion sociale", org: "PNUD RDC",
    sector: "Agence ONU", type: "CDI", level: "intermediaire", status: "potentiel", location: "Kinshasa", score: 88, surprise: false,
    deadline: "À confirmer", source: "UNDP Jobs", url: "https://jobs.undp.org",
    why: "Cible naturelle après 2 ans en Program Associate. Vous pilotez des projets, gérez des partenaires, produisez la stratégie.",
    tags: ["stratégie", "pilotage", "ONU"], pathway: "Cible dans 2 ans",
    potentialNote: "Pas encore ouvert — à surveiller sur UNDP Jobs. Ce type de poste ouvre 2-3 fois par an."
  },
  {
    id: 9, title: "Coordinatrice de programme — Handicap & développement", org: "Handicap International",
    sector: "ONG internationale", type: "CDI", level: "intermediaire", status: "potentiel", location: "Kinshasa", score: 91, surprise: false,
    deadline: "À confirmer", source: "ReliefWeb", url: "https://reliefweb.int",
    why: "Évolution naturelle depuis chargée de projet HI. Vous gérez une équipe, un budget, des partenaires locaux.",
    tags: ["coordination", "management", "handicap"], pathway: "Cible dans 2 ans",
    potentialNote: "Surveiller ReliefWeb + page carrières HI. Relancer votre contact HI Kinshasa pour être en tête de liste."
  },
  {
    id: 10, title: "Chargée de portefeuille — Programmes sociaux", org: "Agence Française de Développement",
    sector: "Bailleur / Coopération", type: "CDI", level: "intermediaire", status: "potentiel", location: "Kinshasa", score: 80, surprise: true,
    deadline: "À confirmer", source: "AFD Careers", url: "https://www.afd.fr/fr/rejoindre-lafd",
    why: "Côté bailleur : vous instruisez les projets, évaluez leur pertinence, accompagnez les porteurs. Votre regard terrain est rare dans ces institutions.",
    tags: ["bailleur", "AFD", "portefeuille"], pathway: "Cible dans 2-3 ans",
    potentialNote: "Créer une alerte sur afd.fr/rejoindre-lafd. Postuler aux VIA (Volontariat International en Administration) comme première étape."
  },
  {
    id: 11, title: "Responsable développement de projets", org: "ACTED RDC",
    sector: "ONG internationale", type: "CDI", level: "intermediaire", status: "ferme", location: "Kinshasa", score: 77, surprise: false,
    deadline: "15 avr. 2026", source: "Acted.org", url: "https://www.acted.org/fr/offres-emploi/",
    why: "Conception de projets, mobilisation de financements, relations bailleurs. Idéal si vous voulez la dimension stratégique sans quitter le terrain.",
    tags: ["développement", "financement", "stratégie"], pathway: "Cible dans 2 ans",
    closedNote: "Offre fermée — ACTED recrute souvent ce profil. Candidature spontanée à jobs@acted.org recommandée."
  },

  // ── SENIOR — vision long terme ──
  {
    id: 12, title: "Country Strategy Advisor — RDC", org: "ONG internationale (HI / IRC / MSF)",
    sector: "ONG internationale", type: "CDI", level: "senior", status: "potentiel", location: "Kinshasa", score: 89, surprise: false,
    deadline: "Vision long terme", source: "ReliefWeb", url: "https://reliefweb.int",
    why: "Votre profil complet (sociologie, terrain, management, analyse contextuelle) converge exactement vers ce rôle. C'est votre cible à 5 ans.",
    tags: ["stratégie", "conseil", "direction"], pathway: "Cible dans 4-5 ans",
    potentialNote: "Horizon 5 ans — construire le chemin depuis un poste junior HI ou PNUD dès maintenant."
  },
  {
    id: 13, title: "Conseillère senior — Politiques sociales & handicap", org: "Banque Mondiale RDC",
    sector: "Bailleur / Coopération", type: "CDI", level: "senior", status: "potentiel", location: "Kinshasa", score: 83, surprise: true,
    deadline: "Vision long terme", source: "World Bank Jobs", url: "https://jobs.worldbank.org",
    why: "De l'autre côté de la table : vous définissez les priorités, évaluez des programmes, influencez les politiques nationales.",
    tags: ["Banque Mondiale", "politiques", "conseil"], pathway: "Cible dans 5 ans",
    potentialNote: "Horizon 5 ans — le programme Young Professionals de la Banque Mondiale peut être une voie d'entrée plus rapide."
  },
];

const SECTORS = ["Tout", "ONG internationale", "Agence ONU", "ONG spécialisée", "Bailleur / Coopération", "Académique", "Formation"];
const LEVELS = [
  { id: "all", label: "Tous les niveaux" },
  { id: "junior", label: "Maintenant", sub: "accessible aujourd'hui" },
  { id: "intermediaire", label: "Dans 2-3 ans", sub: "cible intermédiaire" },
  { id: "senior", label: "Vision 5 ans", sub: "objectif long terme" },
];

const STATUS_STYLES = {
  ouvert:    { label: "Ouvert", bg: "#dcfce7", color: "#166534", dot: "#16a34a" },
  ferme:     { label: "Fermé", bg: "#fee2e2", color: "#991b1b", dot: "#dc2626" },
  potentiel: { label: "Potentiel", bg: "#fef3c7", color: "#92400e", dot: "#d97706" },
};

function ScoreRing({ score }) {
  const color = score >= 85 ? "#22c55e" : score >= 70 ? "#8b5cf6" : "#94a3b8";
  const r = 20, cx = 26, cy = 26, circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" style={{ flexShrink: 0 }}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#e2e8f0" strokeWidth="5" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth="5"
        strokeDasharray={`${dash} ${circ}`} strokeDashoffset={circ / 4}
        strokeLinecap="round" style={{ transition: "stroke-dasharray 0.6s ease" }} />
      <text x={cx} y={cy + 1} textAnchor="middle" dominantBaseline="middle"
        fontSize="12" fontWeight="600" fill={color}>{score}</text>
    </svg>
  );
}

const LEVEL_STYLES = {
  junior:        { label: "Maintenant", bg: "#dcfce7", color: "#166534" },
  intermediaire: { label: "Dans 2-3 ans", bg: "#ede9fe", color: "#5b21b6" },
  senior:        { label: "Vision 5 ans", bg: "#fef3c7", color: "#92400e" },
};

function JobCard({ job, onApply, onSave, saved }) {
  const [expanded, setExpanded] = useState(false);
  const lvl = LEVEL_STYLES[job.level] || LEVEL_STYLES.junior;
  const st = STATUS_STYLES[job.status] || STATUS_STYLES.ouvert;
  const isClosed = job.status === "ferme";

  return (
    <div
      className={`job-card${job.surprise ? " surprise" : ""}${saved ? " saved" : ""}${isClosed ? " closed" : ""}`}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="job-card-top">
        <div className="job-card-left">
          <div className="job-title" style={{ opacity: isClosed ? 0.6 : 1 }}>{job.title}</div>
          <div className="job-org">{job.org} · {job.location}</div>
          <div className="job-badges">
            <span className="badge status-badge" style={{ background: st.bg, color: st.color }}>
              <span className="status-dot-inline" style={{ background: st.dot }} />
              {st.label}
            </span>
            <span className="badge" style={{ background: lvl.bg, color: lvl.color, fontWeight: 600 }}>
              {lvl.label}
            </span>
            <span className="badge badge-sector">{job.sector}</span>
            <span className="badge badge-type">{job.type}</span>
            {job.surprise && <span className="badge badge-surprise">↗ hors zone de confort</span>}
            {job.status === "ouvert" && job.deadline && !["Permanent"].includes(job.deadline) &&
              <span className="badge badge-deadline">⏳ {job.deadline}</span>}
          </div>
        </div>
        <ScoreRing score={job.score} />
      </div>

      {expanded && (
        <div className="job-expanded">
          {isClosed && job.closedNote && (
            <div className="status-note closed-note">
              <span className="status-note-icon">✕</span> {job.closedNote}
            </div>
          )}
          {job.status === "potentiel" && job.potentialNote && (
            <div className="status-note potential-note">
              <span className="status-note-icon">◎</span> {job.potentialNote}
            </div>
          )}
          <div className="job-why">
            <span className="why-label">Pourquoi cette offre ?</span>
            <span> {job.why}</span>
          </div>
          {job.pathway && (
            <div className="job-pathway">
              <span className="pathway-arrow">→</span> {job.pathway}
            </div>
          )}
          <div className="job-tags">
            {job.tags.map(t => <span key={t} className="tag">#{t}</span>)}
          </div>
          <div className="job-actions" onClick={e => e.stopPropagation()}>
            {!isClosed && (
              <a className="btn-primary" href={job.url} target="_blank" rel="noreferrer">
                Voir l'offre →
              </a>
            )}
            <button className="btn-secondary" onClick={() => onApply(job)}>
              {isClosed ? "Candidature spontanée ✦" : "Rédiger ma candidature ✦"}
            </button>
            <button className={`btn-save${saved ? " saved" : ""}`} onClick={() => onSave(job.id)}>
              {saved ? "✓ Sauvegardé" : "Sauvegarder"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function AIChat({ job, onClose }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      const prompt = `Tu es un expert en recrutement humanitaire et ONG. Voici le profil de la candidate :\n\n${PROFILE}\n\nElle souhaite postuler au poste : "${job.title}" chez ${job.org}.\n\nRédige une lettre de motivation percutante, personnalisée et concise (environ 250 mots) en français, adaptée au contexte de Kinshasa et au secteur humanitaire/ONG. La lettre doit mettre en valeur ses expériences les plus pertinentes pour ce poste spécifique.`;
      const res = await callClaude([{ role: "user", content: prompt }]);
      setMessages([
        { role: "user", content: `Rédige ma lettre de motivation pour : ${job.title} chez ${job.org}` },
        { role: "assistant", content: res }
      ]);
      setLoading(false);
    };
    init();
  }, [job]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const newMsg = { role: "user", content: input };
    const history = [...messages, newMsg];
    setMessages(history);
    setInput("");
    setLoading(true);
    const context = `Tu es un expert en recrutement humanitaire et ONG. Profil de la candidate :\n${PROFILE}\n\nPoste visé : ${job.title} chez ${job.org}.`;
    const res = await callClaude([{ role: "user", content: context }, ...history]);
    setMessages([...history, { role: "assistant", content: res }]);
    setLoading(false);
  };

  return (
    <div className="ai-modal-overlay" onClick={onClose}>
      <div className="ai-modal" onClick={e => e.stopPropagation()}>
        <div className="ai-modal-header">
          <div>
            <div className="ai-modal-title">Candidature IA</div>
            <div className="ai-modal-sub">{job.title} · {job.org}</div>
          </div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        <div className="ai-messages">
          {messages.map((m, i) => (
            <div key={i} className={`msg msg-${m.role}`}>
              <div className="msg-bubble">{m.content}</div>
            </div>
          ))}
          {loading && (
            <div className="msg msg-assistant">
              <div className="msg-bubble loading">
                <span className="dot" /><span className="dot" /><span className="dot" />
              </div>
            </div>
          )}
        </div>
        <div className="ai-input-row">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && send()}
            placeholder="Adapter le ton, ajouter un détail..."
            className="ai-input"
          />
          <button className="btn-send" onClick={send} disabled={loading}>→</button>
        </div>
      </div>
    </div>
  );
}

async function callClaude(messages) {
  try {
    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        messages,
      }),
    });
    const data = await res.json();
    return data.content?.map(b => b.text).join("") || "Erreur lors de la génération.";
  } catch {
    return "Impossible de contacter l'IA. Vérifiez votre connexion.";
  }
}

async function fetchAIJobs(setScanStatus) {
  setScanStatus("scanning");
  const prompt = `Tu es un assistant de veille emploi pour Kinshasa, RDC.

Voici le profil de la candidate :
${PROFILE}

Génère 6 offres d'emploi FICTIVES MAIS RÉALISTES qui pourraient exister à Kinshasa en avril 2026, en t'inspirant des organisations réellement présentes en RDC (HI, UNICEF, PNUD, IRC, MSF, COOPI, ACTED, OMS, Save the Children, CBM, Light for the World, etc.).

Pour chaque offre, inclus aussi 2-3 postes "hors zone de confort" (postes académiques, coopération technique, consulting indépendant, secteur privé avec impact social) que la candidate n'aurait pas envisagés spontanément.

Réponds UNIQUEMENT avec un tableau JSON valide (sans markdown, sans texte avant ou après) avec cette structure exacte :
[
  {
    "id": 101,
    "title": "Titre du poste",
    "org": "Organisation",
    "sector": "ONG internationale",
    "type": "CDI",
    "location": "Kinshasa",
    "score": 85,
    "surprise": false,
    "deadline": "15 mai 2026",
    "source": "ReliefWeb",
    "url": "https://reliefweb.int",
    "why": "Explication courte pourquoi ce poste correspond au profil",
    "tags": ["tag1", "tag2"]
  }
]

Les scores doivent être entre 55 et 97. Les postes "surprise" ont surprise: true.`;

  try {
    const res = await callClaude([{ role: "user", content: prompt }]);
    const cleaned = res.replace(/```json|```/g, "").trim();
    const jobs = JSON.parse(cleaned);
    setScanStatus("done");
    return jobs;
  } catch {
    setScanStatus("error");
    return [];
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState("emploi");
  const [jobs, setJobs] = useState(SAMPLE_JOBS);
  const [filter, setFilter] = useState("Tout");
  const [levelFilter, setLevelFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem("savedJobs") || "[]"));
  const [showSaved, setShowSaved] = useState(false);
  const [activeJob, setActiveJob] = useState(null);
  const [scanStatus, setScanStatus] = useState("idle");
  const [lastScan, setLastScan] = useState(null);
  const [sortBy, setSortBy] = useState("score");

  const toggleSave = useCallback((id) => {
    setSaved(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      localStorage.setItem("savedJobs", JSON.stringify(next));
      return next;
    });
  }, []);

  const runScan = async () => {
    const newJobs = await fetchAIJobs(setScanStatus);
    if (newJobs.length > 0) {
      setJobs([...SAMPLE_JOBS, ...newJobs]);
      setLastScan(new Date());
    }
  };

  const filtered = jobs
    .filter(j => {
      if (showSaved) return saved.includes(j.id);
      if (filter !== "Tout" && j.sector !== filter) return false;
      if (levelFilter !== "all" && j.level !== levelFilter) return false;
      if (statusFilter !== "all" && j.status !== statusFilter) return false;
      if (search && !j.title.toLowerCase().includes(search.toLowerCase()) &&
        !j.org.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "level") {
        const order = { junior: 0, intermediaire: 1, senior: 2 };
        return (order[a.level] ?? 1) - (order[b.level] ?? 1);
      }
      return sortBy === "score" ? b.score - a.score : (a.deadline || "z").localeCompare(b.deadline || "z");
    });

  const levelCounts = {
    junior: jobs.filter(j => j.level === "junior").length,
    intermediaire: jobs.filter(j => j.level === "intermediaire").length,
    senior: jobs.filter(j => j.level === "senior").length,
  };

  const stats = {
    total: jobs.length,
    ouvert: jobs.filter(j => j.status === "ouvert").length,
    potentiel: jobs.filter(j => j.status === "potentiel").length,
    ferme: jobs.filter(j => j.status === "ferme").length,
  };

  return (
    <div className="app">
      <div className="tab-bar">
        <div className="tab-bar-logo">
          <div className="logo-mark">CL</div>
          <div className="logo-name-inline">Céline Lefebvre</div>
        </div>
        <div className="tab-nav">
          <button className={`tab-btn${activeTab === "emploi" ? " active" : ""}`} onClick={() => setActiveTab("emploi")}>
            ◉ Offres d'emploi
          </button>
          <button className={`tab-btn${activeTab === "veille" ? " active veille-active" : ""}`} onClick={() => setActiveTab("veille")}>
            ◎ Veille thématique
          </button>
          <button className={`tab-btn${activeTab === "entreprises" ? " active entreprises-active" : ""}`} onClick={() => setActiveTab("entreprises")}>
            ◈ Entreprises RDC
          </button>
        </div>
      </div>

      {activeTab === "veille" ? <VeilleThematique /> : activeTab === "entreprises" ? <Entreprises /> : (
      <div className="app-inner">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-mark">CL</div>
          <div className="logo-text">
            <div className="logo-name">Céline Lefebvre</div>
            <div className="logo-sub">Veille emploi · Kinshasa</div>
          </div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-label">Vue d'ensemble</div>
          <div className="stat-grid">
            <div className="stat-item"><div className="stat-num">{stats.total}</div><div className="stat-desc">Total</div></div>
            <div className="stat-item"><div className="stat-num green">{stats.ouvert}</div><div className="stat-desc">Ouvertes</div></div>
            <div className="stat-item"><div className="stat-num" style={{color:"#d97706"}}>{stats.potentiel}</div><div className="stat-desc">Potentiels</div></div>
            <div className="stat-item"><div className="stat-num" style={{color:"#dc2626"}}>{stats.ferme}</div><div className="stat-desc">Fermées</div></div>
          </div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-label">Statut</div>
          {[
            { id: "all", label: "Toutes les offres", dot: null },
            { id: "ouvert", label: "Ouvertes — postuler maintenant", dot: "#16a34a" },
            { id: "potentiel", label: "Potentielles — à surveiller", dot: "#d97706" },
            { id: "ferme", label: "Fermées — candidature spontanée", dot: "#dc2626" },
          ].map(s => (
            <button key={s.id}
              className={`sidebar-filter status-filter${statusFilter === s.id && !showSaved ? " active" : ""}`}
              style={statusFilter === s.id && !showSaved && STATUS_STYLES[s.id]
                ? { background: STATUS_STYLES[s.id].bg, color: STATUS_STYLES[s.id].color }
                : {}}
              onClick={() => { setStatusFilter(s.id); setShowSaved(false); }}>
              {s.dot && <span className="status-dot" style={{ background: s.dot }} />}
              {s.label}
            </button>
          ))}
        </div>

        <div className="sidebar-section">
          <div className="sidebar-label">Horizon temporel</div>
          {LEVELS.map(l => (
            <button key={l.id}
              className={`sidebar-filter level-filter${levelFilter === l.id && !showSaved ? " active" : ""}`}
              onClick={() => { setLevelFilter(l.id); setShowSaved(false); }}>
              <span className="level-filter-label">{l.label}</span>
              {l.sub && <span className="level-filter-sub">{l.sub}</span>}
            </button>
          ))}
        </div>

        <div className="sidebar-section">
          <div className="sidebar-label">Secteur</div>
          {SECTORS.map(s => (
            <button key={s} className={`sidebar-filter${filter === s && !showSaved ? " active" : ""}`}
              onClick={() => { setFilter(s); setShowSaved(false); }}>
              {s}
            </button>
          ))}
          <button className={`sidebar-filter${showSaved ? " active saved-filter" : ""}`}
            onClick={() => setShowSaved(!showSaved)}>
            ♥ Sauvegardées ({saved.length})
          </button>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-label">Sources surveillées</div>
          {SOURCES.map(s => (
            <a key={s.name} href={s.url} target="_blank" rel="noreferrer" className="source-link">
              {s.name} ↗
            </a>
          ))}
        </div>

        <button className={`scan-btn${scanStatus === "scanning" ? " scanning" : ""}`} onClick={runScan}
          disabled={scanStatus === "scanning"}>
          {scanStatus === "scanning" ? "Scan en cours..." : "✦ Lancer un scan IA"}
        </button>
        {lastScan && <div className="last-scan">Dernier scan : {lastScan.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}</div>}
        {scanStatus === "error" && <div className="scan-error">Erreur — vérifiez votre clé API</div>}
      </aside>

      <main className="main">
        <div className="main-header">
          <div className="search-wrap">
            <span className="search-icon">⌕</span>
            <input className="search-input" placeholder="Rechercher un poste, une organisation..."
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="score">Trier par score</option>
            <option value="level">Trier par horizon</option>
            <option value="deadline">Trier par délai</option>
          </select>
        </div>

        <div className="results-count">
          {filtered.length} offre{filtered.length !== 1 ? "s" : ""}
          {showSaved ? " sauvegardée" + (filtered.length !== 1 ? "s" : "") : filter !== "Tout" ? ` · ${filter}` : ""}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">◇</div>
            <div className="empty-text">Aucune offre dans cette sélection</div>
          </div>
        ) : (
          <div className="jobs-list">
            {filtered.map(job => (
              <JobCard key={job.id} job={job} saved={saved.includes(job.id)}
                onSave={toggleSave} onApply={setActiveJob} />
            ))}
          </div>
        )}
      </main>

      {activeJob && <AIChat job={activeJob} onClose={() => setActiveJob(null)} />}
      </div>
      )}
    </div>
  );
}
