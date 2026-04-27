import { useState } from "react";

const PROFILE_CONTEXT = `
Chercheuse en sociologie, spécialiste du handicap et de la participation sociale, 
expérience terrain à Kinshasa (HI, Délifrance RDC), formation EHESP santé publique, 
thèse en cours à Rennes 2. Approche sciences sociales, recherche-action, droits, inclusion.
`;

const THEMES = {
  onehealth: {
    id: "onehealth",
    label: "One Health / Une seule santé",
    emoji: "◎",
    color: "#1d6b4e",
    colorLight: "#e3f5ee",
    description: "One Health · Une seule santé · Santé humaine, animale & environnementale — angle sciences sociales, RDC",
    keywords: ["One Health", "Une seule santé", "santé globale", "zoonoses", "RDC", "sciences sociales", "participation communautaire", "interface humain-animal", "écosanté"],
    sources: [
      { name: "OMS AFRO", url: "https://www.afro.who.int" },
      { name: "FAO RDC", url: "https://www.fao.org/democratic-republic-of-the-congo" },
      { name: "ReliefWeb One Health", url: "https://reliefweb.int/taxonomy/term/5593" },
      { name: "CGIAR", url: "https://www.cgiar.org" },
      { name: "PLoS ONE", url: "https://journals.plos.org/plosone" },
      { name: "Santé Publique France", url: "https://www.santepubliquefrance.fr" },
      { name: "ANRS Maladies infectieuses", url: "https://www.anrs.fr" },
      { name: "IRD — Une seule santé", url: "https://www.ird.fr/une-seule-sante" },
      { name: "Réseau francophone One Health", url: "https://www.oie.int" },
    ],
  },
  corridors: {
    id: "corridors",
    label: "Corridors",
    emoji: "◈",
    color: "#4a3f9f",
    colorLight: "#eeedfb",
    description: "Corridors économiques, mobilités, transformations sociales — RDC & Afrique centrale",
    keywords: ["corridor Lobito", "corridor TAZARA", "mobilité", "RDC", "sciences sociales", "développement"],
    sources: [
      { name: "Banque Mondiale RDC", url: "https://www.worldbank.org/en/country/drc" },
      { name: "African Development Bank", url: "https://www.afdb.org" },
      { name: "UNCTAD", url: "https://unctad.org" },
      { name: "IFRI Afrique", url: "https://www.ifri.org/fr/themes/zones-geographiques/afrique-subsaharienne" },
      { name: "Sciences Po CERI", url: "https://www.sciencespo.fr/ceri/" },
      { name: "Journal of African Economies", url: "https://academic.oup.com/jae" },
    ],
  },
};

const CONTENT_TYPES = [
  { id: "all", label: "Tout" },
  { id: "research", label: "Recherche & rapports" },
  { id: "funding", label: "Appels à projets" },
  { id: "jobs", label: "Emploi & consultances" },
];

const TYPE_STYLES = {
  research: { bg: "#e3f5ee", color: "#1d6b4e", label: "Recherche" },
  funding: { bg: "#fef3c7", color: "#92400e", label: "Financement" },
  jobs: { bg: "#eeedfb", color: "#4a3f9f", label: "Emploi" },
};

const SAMPLE_ITEMS = {
  onehealth: [
    {
      id: "oh1", type: "research", theme: "onehealth", score: 92, new: true,
      title: "Approches participatives en One Health / Une seule santé : leçons de la RDC",
      source: "Lancet One Health", date: "mars 2026",
      url: "https://www.thelancet.com/journals/lanonc/home",
      summary: "Revue systématique des méthodes de participation communautaire dans les programmes One Health en Afrique centrale. Angle sciences sociales dominant.",
      relevance: "Directement dans votre champ : participation, sciences sociales, RDC. Potentiel de citation dans votre thèse.",
      tags: ["participation", "Afrique centrale", "méthodes"],
    },
    {
      id: "oh2", type: "funding", theme: "onehealth", score: 88, new: true,
      title: "Appel à projets — One Health & sciences humaines (ANRS MIE)",
      source: "ANRS Maladies infectieuses émergentes", date: "clôture : 30 juin 2026",
      url: "https://www.anrs.fr",
      summary: "Financement de recherches croisant sciences sociales et One Health en contexte africain. Priorité aux approches interdisciplinaires et aux terrains en RDC ou bassin du Congo.",
      relevance: "Votre profil EHESP + terrain Kinshasa + approche recherche-action est exactement ce qu'ils cherchent.",
      tags: ["financement", "interdisciplinaire", "ANRS"],
    },
    {
      id: "oh3", type: "jobs", theme: "onehealth", score: 79, new: false,
      title: "Consultante — Sciences sociales & One Health",
      source: "FAO RDC / Kinshasa", date: "délai : 20 avr. 2026",
      url: "https://www.fao.org/democratic-republic-of-the-congo",
      summary: "Mission de 3 mois pour analyser les perceptions communautaires des programmes One Health dans le pool de Kinshasa. Méthodes qualitatives requises.",
      relevance: "Votre expertise en recherche-action et votre présence à Kinshasa sont des atouts décisifs.",
      tags: ["consultance", "FAO", "qualitatif"],
    },
    {
      id: "oh4", type: "research", theme: "onehealth", score: 74, new: false,
      title: "Dossier thématique : Stigmate et maladies zoonotiques en RDC",
      source: "Social Science & Medicine", date: "janv. 2026",
      url: "https://www.sciencedirect.com/journal/social-science-and-medicine",
      summary: "Numéro spécial sur les dimensions sociales des maladies à l'interface humain-animal. Plusieurs articles sur la RDC et les représentations du risque.",
      relevance: "Croise directement votre thèse sur le stigmate avec One Health — angle de publication original.",
      tags: ["stigmate", "zoonoses", "représentations"],
    },
    {
      id: "oh5", type: "funding", theme: "onehealth", score: 71, new: true,
      title: "Bourse de mobilité — IRD / Une seule santé en Afrique centrale",
      source: "Institut de Recherche pour le Développement", date: "clôture : 15 mai 2026",
      url: "https://www.ird.fr/une-seule-sante",
      summary: "Bourse de 6 mois pour chercheurs en sciences sociales travaillant sur les interfaces santé-environnement en Afrique centrale. L'IRD utilise le terme 'Une seule santé' dans sa programmation francophone.",
      relevance: "Combinaison idéale avec votre thèse en cours et votre ancrage à Kinshasa. Le terme IRD ouvre des réseaux distincts de ceux balisés par 'One Health'.",
      tags: ["IRD", "Une seule santé", "bourse"],
    },
    {
      id: "oh6", type: "research", theme: "onehealth", score: 85, new: true,
      title: "Réseau francophone 'Une seule santé' — appel à contributions RDC",
      source: "Réseau IRD / CIRAD / ANRS", date: "avr. 2026",
      url: "https://www.ird.fr",
      summary: "Le réseau francophone 'Une seule santé' coordonné par l'IRD et le CIRAD cherche des contributions sur les dimensions sociales et communautaires en Afrique subsaharienne. Distinct du réseau anglophone One Health — accès à des financements et revues différents.",
      relevance: "Votre double profil sociologie + santé publique (EHESP) + terrain RDC vous positionne idéalement pour intégrer ce réseau encore peu saturé.",
      tags: ["réseau francophone", "CIRAD", "IRD"],
    },
    {
      id: "oh7", type: "jobs", theme: "onehealth", score: 77, new: true,
      title: "Chargée de programme — Écosanté & communautés vulnérables",
      source: "OMS AFRO / Brazzaville", date: "délai : 30 mai 2026",
      url: "https://www.afro.who.int",
      summary: "L'OMS AFRO recrute pour un programme régional 'Une seule santé' couvrant le bassin du Congo. Coordination des parties prenantes nationales, production de rapports, interface avec les équipes pays dont la RDC.",
      relevance: "Votre formation EHESP + expérience HI Kinshasa + approche droits et participation sociale correspond au profil recherché par l'OMS AFRO.",
      tags: ["OMS AFRO", "écosanté", "Bassin du Congo"],
    },
    {
      id: "oh8", type: "funding", theme: "onehealth", score: 68, new: false,
      title: "Prix jeune chercheur — Interface santé-société en Afrique (APAD)",
      source: "Association pour l'Anthropologie du Changement Social", date: "clôture : 30 mai 2026",
      url: "https://apad-association.org",
      summary: "Prix récompensant des travaux en sciences sociales sur les interfaces santé-société en Afrique. Le thème 'Une seule santé' est explicitement mentionné pour l'édition 2026.",
      relevance: "Votre thèse sur le stigmate peut être repositionnée sous l'angle 'Une seule santé' — angle original et valorisant pour la visibilité académique.",
      tags: ["prix", "APAD", "jeune chercheur"],
    },
  ],
  corridors: [
    {
      id: "co1", type: "research", theme: "corridors", score: 90, new: true,
      title: "Corridor Lobito : transformations sociales et mobilités en RDC",
      source: "African Affairs / Oxford", date: "fév. 2026",
      url: "https://academic.oup.com/afraf",
      summary: "Analyse des reconfigurations sociales le long du corridor Lobito (Angola-Zambie-RDC). Focus sur les communautés déplacées, les nouvelles mobilités et les inégalités d'accès.",
      relevance: "Votre formation en sociologie et développement social + terrain RDC vous permet de contribuer à ce débat en construction.",
      tags: ["Lobito", "mobilité", "inégalités"],
    },
    {
      id: "co2", type: "funding", theme: "corridors", score: 86, new: true,
      title: "Appel à recherches — Corridors africains & sciences sociales (UE Horizon)",
      source: "Commission européenne — Horizon Europe", date: "clôture : 1 juil. 2026",
      url: "https://eic.ec.europa.eu",
      summary: "Programme de recherche sur les impacts sociaux des corridors de développement en Afrique subsaharienne. Priorité aux approches participatives et aux droits des communautés.",
      relevance: "Votre double compétence droits/participation + connaissance terrain RDC est rare et recherchée dans ces consortiums.",
      tags: ["Horizon Europe", "droits", "participation"],
    },
    {
      id: "co3", type: "jobs", theme: "corridors", score: 77, new: false,
      title: "Chercheuse associée — Impacts sociaux corridor Lobito",
      source: "IFRI / Sciences Po Paris", date: "délai : 10 mai 2026",
      url: "https://www.ifri.org",
      summary: "Poste de chercheuse associée pour analyser les dimensions sociales et politiques du corridor Lobito, notamment en RDC. Mission de terrain requise.",
      relevance: "Hors zone de confort — mais votre thèse en cours et votre connaissance de Kinshasa sont des atouts réels pour un tel poste.",
      tags: ["IFRI", "Lobito", "politique"],
    },
    {
      id: "co4", type: "research", theme: "corridors", score: 72, new: false,
      title: "Rapports de la Banque Mondiale : corridors et inclusion économique en RDC",
      source: "World Bank Open Knowledge", date: "déc. 2025",
      url: "https://openknowledge.worldbank.org",
      summary: "Série de rapports sur les effets des corridors régionaux sur l'inclusion économique locale, avec des données sur la RDC. Perspective développement et droits.",
      relevance: "Ressource de fond pour comprendre le cadrage institutionnel — utile pour positionner votre angle sciences sociales critique.",
      tags: ["Banque Mondiale", "inclusion", "données"],
    },
    {
      id: "co5", type: "funding", theme: "corridors", score: 69, new: true,
      title: "Prix de thèse — Mobilités et développement en Afrique (APAD)",
      source: "Association pour l'Anthropologie du Changement Social", date: "clôture : 30 mai 2026",
      url: "https://apad-association.org",
      summary: "Prix récompensant des thèses en sciences sociales sur les transformations liées au développement en Afrique, dont les projets d'infrastructure et mobilités.",
      relevance: "Votre thèse sur le stigmate peut être repositionnée dans le contexte des mobilités forcées liées aux corridors.",
      tags: ["prix", "thèse", "APAD"],
    },
  ],
};

async function callClaude(messages) {
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, messages }),
    });
    const data = await res.json();
    return data.content?.map(b => b.text).join("") || "Erreur.";
  } catch {
    return "Impossible de contacter l'IA.";
  }
}

async function generateItems(theme, setScanStatus) {
  setScanStatus("scanning");
  const t = THEMES[theme];
  const onehealthNote = theme === "onehealth"
    ? `\nIMPORTANT : utilise les DEUX termes — "One Health" (réseaux anglophones, OMS, FAO, CGIAR) ET "Une seule santé" (réseaux francophones, IRD, CIRAD, ANRS, ministères africains). Ce sont deux portes d'entrée vers des réseaux et financements distincts. Inclure au moins 2 entrées utilisant spécifiquement le terme "Une seule santé".`
    : "";

  const prompt = `Tu es un assistant de veille académique et professionnelle spécialisé en sciences sociales, Afrique centrale, RDC.

Profil de la chercheuse : ${PROFILE_CONTEXT}

Génère 6 entrées de veille FICTIVES MAIS RÉALISTES pour la thématique "${t.label}" en RDC, couvrant les trois types suivants (2 de chaque) :
- "research" : articles, rapports, revues, working papers publiés récemment
- "funding" : appels à projets, bourses, financements ouverts
- "jobs" : offres d'emploi, consultances, postes de chercheuse liés à cette thématique à Kinshasa ou en lien avec la RDC
${onehealthNote}
Mots-clés à intégrer : ${t.keywords.join(", ")}
Angle obligatoire : sciences sociales, participation, droits, inclusion — PAS de contenu purement biomédical ou technique.

Réponds UNIQUEMENT avec un tableau JSON valide (sans markdown) :
[
  {
    "id": "gen1",
    "type": "research",
    "theme": "${theme}",
    "score": 85,
    "new": true,
    "title": "Titre réaliste",
    "source": "Revue ou organisation",
    "date": "avr. 2026",
    "url": "https://url-realiste.org",
    "summary": "Résumé en 2 phrases",
    "relevance": "Pourquoi c'est pertinent pour ce profil spécifique",
    "tags": ["tag1", "tag2"]
  }
]`;

  try {
    const res = await callClaude([{ role: "user", content: prompt }]);
    const cleaned = res.replace(/```json|```/g, "").trim();
    const items = JSON.parse(cleaned);
    setScanStatus("done");
    return items;
  } catch {
    setScanStatus("error");
    return [];
  }
}

function ItemCard({ item }) {
  const [expanded, setExpanded] = useState(false);
  const typeStyle = TYPE_STYLES[item.type];
  const theme = THEMES[item.theme];

  return (
    <div
      className={`item-card${item.new ? " item-new" : ""}`}
      style={{ borderLeft: `3px solid ${theme.color}` }}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="item-top">
        <div className="item-left">
          <div className="item-badges">
            <span className="badge" style={{ background: typeStyle.bg, color: typeStyle.color }}>
              {typeStyle.label}
            </span>
            {item.new && <span className="badge badge-new-item">nouveau</span>}
            <span className="badge badge-score" style={{ background: theme.colorLight, color: theme.color }}>
              ↑ {item.score}
            </span>
          </div>
          <div className="item-title">{item.title}</div>
          <div className="item-meta">{item.source} · {item.date}</div>
        </div>
      </div>

      {expanded && (
        <div className="item-expanded">
          <div className="item-summary">{item.summary}</div>
          <div className="item-relevance">
            <span className="relevance-label">Pourquoi c'est pertinent →</span>
            <span> {item.relevance}</span>
          </div>
          <div className="item-tags">
            {item.tags.map(t => <span key={t} className="tag">#{t}</span>)}
          </div>
          <div className="item-actions" onClick={e => e.stopPropagation()}>
            <a className="btn-primary" href={item.url} target="_blank" rel="noreferrer">
              Consulter →
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default function VeilleThematique() {
  const [activeTheme, setActiveTheme] = useState("onehealth");
  const [typeFilter, setTypeFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [items, setItems] = useState(SAMPLE_ITEMS);
  const [scanStatus, setScanStatus] = useState("idle");
  const [lastScan, setLastScan] = useState(null);

  const theme = THEMES[activeTheme];

  const runScan = async () => {
    const newItems = await generateItems(activeTheme, setScanStatus);
    if (newItems.length > 0) {
      setItems(prev => ({
        ...prev,
        [activeTheme]: [...SAMPLE_ITEMS[activeTheme], ...newItems],
      }));
      setLastScan(new Date());
    }
  };

  const filtered = (items[activeTheme] || []).filter(item => {
    if (typeFilter !== "all" && item.type !== typeFilter) return false;
    if (search && !item.title.toLowerCase().includes(search.toLowerCase()) &&
      !item.summary.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }).sort((a, b) => b.score - a.score);

  const counts = {
    research: items[activeTheme].filter(i => i.type === "research").length,
    funding: items[activeTheme].filter(i => i.type === "funding").length,
    jobs: items[activeTheme].filter(i => i.type === "jobs").length,
  };

  return (
    <div className="veille-wrap">
      <div className="veille-sidebar">
        <div className="veille-sidebar-title">Veille thématique</div>

        <div className="theme-switcher">
          {Object.values(THEMES).map(t => (
            <button
              key={t.id}
              className={`theme-btn${activeTheme === t.id ? " active" : ""}`}
              style={activeTheme === t.id ? { background: t.colorLight, color: t.color, borderColor: t.color } : {}}
              onClick={() => { setActiveTheme(t.id); setTypeFilter("all"); }}
            >
              <span className="theme-emoji">{t.emoji}</span>
              <div>
                <div className="theme-btn-label">{t.label}</div>
                <div className="theme-btn-sub">RDC · sciences sociales</div>
              </div>
            </button>
          ))}
        </div>

        <div className="sidebar-section">
          <div className="sidebar-label">Type de contenu</div>
          {CONTENT_TYPES.map(ct => (
            <button
              key={ct.id}
              className={`sidebar-filter${typeFilter === ct.id ? " active" : ""}`}
              style={typeFilter === ct.id ? { background: theme.colorLight, color: theme.color } : {}}
              onClick={() => setTypeFilter(ct.id)}
            >
              {ct.label}
              {ct.id !== "all" && <span className="filter-count">{counts[ct.id] || 0}</span>}
            </button>
          ))}
        </div>

        <div className="sidebar-section">
          <div className="sidebar-label">Sources — {theme.label}</div>
          {theme.sources.map(s => (
            <a key={s.name} href={s.url} target="_blank" rel="noreferrer" className="source-link">{s.name} ↗</a>
          ))}
        </div>

        <button
          className={`scan-btn${scanStatus === "scanning" ? " scanning" : ""}`}
          style={{ background: scanStatus !== "scanning" ? theme.color : undefined }}
          onClick={runScan}
          disabled={scanStatus === "scanning"}
        >
          {scanStatus === "scanning" ? "Scan en cours..." : "✦ Scan IA — " + theme.label}
        </button>
        {lastScan && <div className="last-scan">Dernier scan : {lastScan.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}</div>}
        {scanStatus === "error" && <div className="scan-error">Erreur — vérifiez votre clé API</div>}
      </div>

      <div className="veille-main">
        <div className="veille-header">
          <div className="veille-theme-title" style={{ color: theme.color }}>
            {theme.emoji} {theme.label}
          </div>
          <div className="veille-description">{theme.description}</div>
        </div>

        <div className="main-header">
          <div className="search-wrap">
            <span className="search-icon">⌕</span>
            <input
              className="search-input"
              placeholder="Rechercher dans la veille..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="results-count">
          {filtered.length} résultat{filtered.length !== 1 ? "s" : ""}
          {typeFilter !== "all" ? ` · ${CONTENT_TYPES.find(c => c.id === typeFilter)?.label}` : ""}
        </div>

        <div className="stat-grid" style={{ marginBottom: "1.25rem" }}>
          {[
            { label: "Recherche & rapports", val: counts.research, color: "#1d6b4e", bg: "#e3f5ee" },
            { label: "Appels à projets", val: counts.funding, color: "#92400e", bg: "#fef3c7" },
            { label: "Emploi & consultances", val: counts.jobs, color: "#4a3f9f", bg: "#eeedfb" },
          ].map(s => (
            <div key={s.label} className="stat-item" style={{ background: s.bg }}>
              <div className="stat-num" style={{ color: s.color, fontSize: "22px" }}>{s.val}</div>
              <div className="stat-desc" style={{ color: s.color, opacity: 0.8 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">◇</div>
            <div className="empty-text">Aucun résultat — lancez un scan IA pour en générer</div>
          </div>
        ) : (
          <div className="jobs-list">
            {filtered.map(item => <ItemCard key={item.id} item={item} />)}
          </div>
        )}
      </div>
    </div>
  );
}
