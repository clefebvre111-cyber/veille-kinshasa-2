import { useState, useEffect } from "react";

const SECTORS = [
  { id: "all", label: "Tous les secteurs" },
  { id: "mines", label: "Mines & extractif" },
  { id: "telecoms", label: "Télécoms" },
  { id: "finance", label: "Finance & banques" },
  { id: "agro", label: "Agro-industrie & FMCG" },
  { id: "sante", label: "Santé & pharma" },
  { id: "conseil", label: "Conseil & audit" },
];

const ROLE_TYPES = [
  { id: "all", label: "Tous les rôles" },
  { id: "rse", label: "RSE & développement communautaire" },
  { id: "affaires", label: "Affaires publiques" },
  { id: "formation", label: "Formation & RH" },
  { id: "projet", label: "Gestion de projets sociaux" },
];

const SECTOR_STYLES = {
  mines:    { bg: "#fef3c7", color: "#92400e", border: "#fde68a" },
  telecoms: { bg: "#ede9fe", color: "#5b21b6", border: "#ddd6fe" },
  finance:  { bg: "#dbeafe", color: "#1e40af", border: "#bfdbfe" },
  agro:     { bg: "#dcfce7", color: "#166534", border: "#bbf7d0" },
  sante:    { bg: "#fce7f3", color: "#9d174d", border: "#fbcfe8" },
  conseil:  { bg: "#f1f5f9", color: "#334155", border: "#e2e8f0" },
};

const COMPANIES = [
  // ── MINES & EXTRACTIF ──
  {
    id: 1, name: "Glencore / Kamoto Copper Company", sector: "mines",
    hq: "Suisse", presence: "Katanga (Kolwezi) + Kinshasa",
    size: "5 000+ employés RDC", website: "https://www.glencore.com",
    description: "Premier producteur mondial de cuivre et cobalt, présence massive en RDC via KCC et Mutanda Mining. Bureau de représentation à Kinshasa.",
    score: 72, fit: "intermédiaire",
    roles: [
      { type: "rse", title: "Community Relations Officer", level: "junior", note: "Gestion des relations avec les communautés riveraines des sites miniers. Votre formation sociologie + terrain RDC est un atout direct." },
      { type: "rse", title: "Social Performance Manager", level: "intermediaire", note: "Pilotage des programmes RSE, reporting ESG, dialogue parties prenantes. Cible dans 2-3 ans." },
      { type: "affaires", title: "Government & Public Affairs Advisor", level: "intermediaire", note: "Relations avec les autorités congolaises. Votre passage à la Représentation France/UE est valorisable ici." },
    ],
    recrutement: ["LinkedIn", "Glencore Careers", "Réseau local Kinshasa"],
  },
  {
    id: 2, name: "Ivanhoe Mines", sector: "mines",
    hq: "Canada", presence: "Lualaba + bureau Kinshasa",
    size: "3 000+ employés RDC", website: "https://www.ivanhoemines.com",
    description: "Opérateur du projet Kamoa-Kakula, l'une des plus grandes mines de cuivre au monde. Croissance rapide, recrutement actif.",
    score: 70, fit: "intermédiaire",
    roles: [
      { type: "rse", title: "Social Investment Coordinator", level: "junior", note: "Coordination des investissements sociaux locaux (santé, éducation, inclusion). Profil exact recherché." },
      { type: "formation", title: "Training & Development Officer", level: "junior", note: "Formation des équipes locales, développement des compétences. Vos 120h d'enseignement + ParticipaTic sont des atouts." },
      { type: "projet", title: "Community Development Manager", level: "intermediaire", note: "Pilotage des projets de développement communautaire autour des sites. Cible 2-3 ans." },
    ],
    recrutement: ["Ivanhoe Careers", "LinkedIn", "Médias locaux Katanga"],
  },
  {
    id: 3, name: "Barrick Gold / Kibali Goldmines", sector: "mines",
    hq: "Canada", presence: "Ituri (Dingila) + Kinshasa",
    size: "2 500+ employés RDC", website: "https://www.barrick.com",
    description: "Mine d'or Kibali, coentreprise Barrick/AngloGold. Bureau de coordination à Kinshasa pour les fonctions support et gouvernance.",
    score: 65, fit: "intermediaire",
    roles: [
      { type: "rse", title: "Sustainability & Community Affairs Officer", level: "junior", note: "Reporting développement durable, relations communautaires. Votre formation recherche-action est pertinente." },
      { type: "affaires", title: "Stakeholder Engagement Coordinator", level: "junior", note: "Cartographie et animation des parties prenantes institutionnelles." },
    ],
    recrutement: ["Barrick Careers", "LinkedIn"],
  },

  // ── TÉLÉCOMS ──
  {
    id: 4, name: "Vodacom RDC", sector: "telecoms",
    hq: "Afrique du Sud", presence: "Kinshasa + 14 provinces",
    size: "1 200+ employés directs", website: "https://www.vodacom.cd",
    description: "Leader télécoms en RDC. Programmes actifs d'inclusion numérique, M-Pesa (mobile money), et initiatives santé digitale.",
    score: 68, fit: "junior",
    roles: [
      { type: "rse", title: "CSR & Foundation Program Officer", level: "junior", note: "Gestion des programmes RSE Vodacom Foundation (éducation, santé, femmes). Kinshasa. Accessible maintenant." },
      { type: "formation", title: "Digital Inclusion Project Manager", level: "junior", note: "Projets d'inclusion numérique pour populations vulnérables — croise parfaitement votre expertise handicap + e-learning (ParticipaTic)." },
      { type: "affaires", title: "Public Affairs & Regulatory Officer", level: "intermediaire", note: "Relations avec le régulateur ARPTC et les ministères. Votre passage à la Représentation France/UE est un signal fort." },
    ],
    recrutement: ["Vodacom RDC Careers", "LinkedIn", "Mediacongo"],
  },
  {
    id: 5, name: "Airtel RDC", sector: "telecoms",
    hq: "Inde (Bharti)", presence: "Kinshasa + présence nationale",
    size: "800+ employés", website: "https://www.africa.airtel.com/drc",
    description: "Deuxième opérateur en RDC. Programmes actifs sur la santé mobile, l'agriculture connectée et les services financiers.",
    score: 62, fit: "junior",
    roles: [
      { type: "rse", title: "Social Impact Officer", level: "junior", note: "Suivi des impacts sociaux des programmes Airtel Money et santé mobile. Accessible avec votre profil." },
      { type: "projet", title: "Community Partnership Coordinator", level: "junior", note: "Partenariats avec ONG et institutions locales sur les projets d'impact." },
    ],
    recrutement: ["LinkedIn", "Mediacongo", "Indeed RDC"],
  },

  // ── FINANCE & BANQUES ──
  {
    id: 6, name: "Rawbank", sector: "finance",
    hq: "RDC (filiale groupe international)", presence: "Kinshasa + 30 agences",
    size: "2 000+ employés", website: "https://www.rawbank.cd",
    description: "Première banque privée de RDC. Forte politique RSE, programmes d'inclusion financière et de formation des PME. Recrutement actif de profils atypiques.",
    score: 66, fit: "junior",
    roles: [
      { type: "rse", title: "Responsable RSE & Impact", level: "junior", note: "Pilotage de la stratégie RSE, reporting, partenariats. Votre formation sociologie + gestion de projet est exactement ce qu'ils cherchent." },
      { type: "formation", title: "Chargée de formation & développement RH", level: "junior", note: "Conception et animation de programmes de formation interne. Vos 120h d'enseignement + expérience management (Délifrance) sont des atouts." },
      { type: "projet", title: "Chargée de projets — Inclusion financière", level: "intermediaire", note: "Programmes d'accès aux services financiers pour populations vulnérables. Cible naturelle avec votre profil." },
    ],
    recrutement: ["Rawbank Careers", "LinkedIn", "Mediacongo"],
  },
  {
    id: 7, name: "Ecobank RDC", sector: "finance",
    hq: "Togo (pan-africain)", presence: "Kinshasa + agences",
    size: "600+ employés", website: "https://www.ecobank.com",
    description: "Réseau bancaire panafricain présent dans 35 pays. Programmes actifs d'inclusion financière et de financement des PME en RDC.",
    score: 60, fit: "junior",
    roles: [
      { type: "rse", title: "Social Impact & CSR Officer", level: "junior", note: "Suivi des programmes d'impact social. Poste accessible, bon point d'entrée dans le secteur financier." },
      { type: "affaires", title: "Stakeholder Relations Officer", level: "junior", note: "Relations avec les partenaires institutionnels et les régulateurs." },
    ],
    recrutement: ["Ecobank Careers", "LinkedIn"],
  },
  {
    id: 8, name: "Standard Bank RDC", sector: "finance",
    hq: "Afrique du Sud", presence: "Kinshasa",
    size: "400+ employés", website: "https://www.standardbank.com",
    description: "Première banque africaine par actifs. Présence à Kinshasa avec focus sur les grandes entreprises et projets d'infrastructure.",
    score: 58, fit: "intermediaire",
    roles: [
      { type: "affaires", title: "Government Relations & Public Affairs", level: "intermediaire", note: "Relations institutionnelles dans le secteur financier. Cible dans 2-3 ans avec plus d'expérience." },
      { type: "rse", title: "Community Investment Manager", level: "intermediaire", note: "Gestion des investissements communautaires du groupe en RDC." },
    ],
    recrutement: ["Standard Bank Careers", "LinkedIn"],
  },

  // ── AGRO-INDUSTRIE & FMCG ──
  {
    id: 9, name: "Bralima (Heineken)", sector: "agro",
    hq: "Pays-Bas", presence: "Kinshasa, Boma, Bukavu, Kisangani",
    size: "3 000+ employés", website: "https://www.bralima.cd",
    description: "Filiale Heineken, brasseur historique de RDC. Fort ancrage local, programme RSE actif autour de l'eau, de l'agriculture et des communautés.",
    score: 69, fit: "junior",
    roles: [
      { type: "rse", title: "Sustainability & Community Affairs Officer", level: "junior", note: "Programmes durabilité et relations communautaires. Accessible maintenant — votre profil gestion de projet + terrain est valorisable." },
      { type: "formation", title: "Training & Organizational Development Officer", level: "junior", note: "Développement des compétences des équipes locales. Votre expérience management Délifrance (32 personnes) + enseignement est un argument fort." },
    ],
    recrutement: ["Heineken Careers", "LinkedIn", "Mediacongo"],
  },
  {
    id: 10, name: "Nestlé RDC", sector: "agro",
    hq: "Suisse", presence: "Kinshasa (siège régional)",
    size: "500+ employés RDC", website: "https://www.nestle-cwa.com",
    description: "Présence historique en RDC. Programmes nutrition, inclusion des femmes dans la chaîne d'approvisionnement, et développement rural.",
    score: 64, fit: "junior",
    roles: [
      { type: "rse", title: "CSV (Creating Shared Value) Officer", level: "junior", note: "Pilotage des programmes de valeur partagée (nutrition, eau, développement rural). Votre approche sociologie du terrain est rare dans ces équipes." },
      { type: "projet", title: "Social Projects Coordinator", level: "junior", note: "Coordination des projets sociaux avec les partenaires ONG et institutionnels." },
    ],
    recrutement: ["Nestlé Careers", "LinkedIn"],
  },
  {
    id: 11, name: "Unilever RDC", sector: "agro",
    hq: "Pays-Bas / Royaume-Uni", presence: "Kinshasa",
    size: "300+ employés", website: "https://www.unilever.com",
    description: "Présence via distributeurs et bureau commercial. Programme Unilever Sustainable Living Plan actif en Afrique centrale.",
    score: 60, fit: "intermediaire",
    roles: [
      { type: "rse", title: "Sustainability & Social Impact Manager", level: "intermediaire", note: "Pilotage de la stratégie développement durable locale. Cible dans 2-3 ans." },
    ],
    recrutement: ["Unilever Careers", "LinkedIn"],
  },

  // ── SANTÉ & PHARMA ──
  {
    id: 12, name: "Johnson & Johnson / Janssen RDC", sector: "sante",
    hq: "États-Unis", presence: "Kinshasa (bureau régional)",
    size: "Bureau régional", website: "https://www.jnj.com",
    description: "Programmes actifs en santé maternelle, VIH et maladies négligées en RDC. Partenariats forts avec OMS, USAID et ONG locales.",
    score: 74, fit: "junior",
    roles: [
      { type: "affaires", title: "Government Affairs & Market Access Officer", level: "junior", note: "Relations avec le Ministère de la Santé et les régulateurs. Votre formation EHESP santé publique est un signal fort." },
      { type: "rse", title: "Global Public Health Program Coordinator", level: "junior", note: "Coordination des programmes santé publique avec les partenaires institutionnels. Profil EHESP + terrain RDC = match fort." },
    ],
    recrutement: ["J&J Careers", "LinkedIn"],
  },
  {
    id: 13, name: "Roche / Genentech RDC", sector: "sante",
    hq: "Suisse", presence: "Kinshasa (distributeur + bureau)",
    size: "Bureau régional", website: "https://www.roche.com",
    description: "Présence via partenariats et programmes d'accès aux médicaments. Initiatives actives sur le diagnostic et les maladies infectieuses.",
    score: 67, fit: "intermediaire",
    roles: [
      { type: "affaires", title: "Access & Partnership Officer", level: "intermediaire", note: "Développement des partenariats pour l'accès aux soins. Cible dans 2-3 ans avec plus d'expérience secteur santé." },
      { type: "projet", title: "Patient Access Project Manager", level: "intermediaire", note: "Projets d'accès aux traitements pour populations vulnérables — croise votre expertise inclusion." },
    ],
    recrutement: ["Roche Careers", "LinkedIn"],
  },
  {
    id: 14, name: "MSF (Médecins Sans Frontières) — fonctions support", sector: "sante",
    hq: "International (Genève)", presence: "Kinshasa + plusieurs provinces",
    size: "500+ employés RDC", website: "https://www.msf.org",
    description: "MSF recrute aussi des profils non-médicaux : coordination, RH, formation, analyse contextuelle. Bureau de coordination à Kinshasa.",
    score: 78, fit: "junior",
    roles: [
      { type: "formation", title: "HR & Training Coordinator", level: "junior", note: "Formation du personnel national, développement des compétences. Votre expérience enseignement + management d'équipe (32 pers.) est directement pertinente." },
      { type: "projet", title: "Project Coordinator — fonctions support", level: "junior", note: "Coordination des projets support (logistique, RH, communication). Accessible maintenant." },
      { type: "affaires", title: "Advocacy & Communications Officer", level: "intermediaire", note: "Plaidoyer et communication institutionnelle. Votre production de contenus et vos projets de recherche-action sont valorisables." },
    ],
    recrutement: ["MSF Careers", "LinkedIn", "ReliefWeb"],
  },

  // ── CONSEIL & AUDIT ──
  {
    id: 15, name: "Deloitte RDC", sector: "conseil",
    hq: "International", presence: "Kinshasa",
    size: "200+ employés", website: "https://www.deloitte.com/cd",
    description: "Cabinet d'audit et conseil présent à Kinshasa. Département Risk Advisory et Human Capital actifs sur les projets de développement institutionnel.",
    score: 71, fit: "intermediaire",
    roles: [
      { type: "projet", title: "Consultante — Développement institutionnel", level: "intermediaire", note: "Missions d'évaluation de programmes, renforcement de capacités institutionnelles. Votre profil chercheure-praticienne est rare dans ces cabinets." },
      { type: "formation", title: "Learning & Development Consultant", level: "junior", note: "Conception de programmes de formation pour clients ONG/secteur public. Accessible maintenant avec votre background pédagogique." },
    ],
    recrutement: ["Deloitte Careers", "LinkedIn"],
  },
  {
    id: 16, name: "PwC RDC", sector: "conseil",
    hq: "International", presence: "Kinshasa",
    size: "150+ employés", website: "https://www.pwc.com/cd",
    description: "Cabinet présent à Kinshasa avec forte activité sur les projets financés par bailleurs (Banque Mondiale, AFD, UE). Profils en sciences sociales recrutés pour les évaluations.",
    score: 73, fit: "intermediaire",
    roles: [
      { type: "projet", title: "Consultante — Évaluation de programmes", level: "intermediaire", note: "Évaluations de projets financés par bailleurs internationaux. Votre expérience HI + SCOPEO est exactement ce qu'ils cherchent." },
      { type: "affaires", title: "Public Sector Advisory Consultant", level: "intermediaire", note: "Conseil aux institutions publiques congolaises. Cible dans 2-3 ans." },
    ],
    recrutement: ["PwC Careers", "LinkedIn"],
  },
];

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

function CompanyCard({ company, onAskStrategy }) {
  const [expanded, setExpanded] = useState(false);
  const [roleFilter, setRoleFilter] = useState("all");
  const sStyle = SECTOR_STYLES[company.sector] || SECTOR_STYLES.conseil;
  const sLabel = SECTORS.find(s => s.id === company.sector)?.label || company.sector;

  const fitLabel = company.fit === "junior" ? "Maintenant" : company.fit === "intermediaire" ? "Dans 2-3 ans" : "Vision 5 ans";
  const fitStyle = company.fit === "junior"
    ? { bg: "#dcfce7", color: "#166534" }
    : company.fit === "intermediaire"
    ? { bg: "#ede9fe", color: "#5b21b6" }
    : { bg: "#fef3c7", color: "#92400e" };

  const visibleRoles = company.roles.filter(r => roleFilter === "all" || r.type === roleFilter);

  return (
    <div className={`company-card${expanded ? " expanded" : ""}`}>
      <div className="company-card-header" onClick={() => setExpanded(!expanded)}>
        <div className="company-card-left">
          <div className="company-name">{company.name}</div>
          <div className="company-meta">{company.hq} · {company.presence}</div>
          <div className="company-badges">
            <span className="badge" style={{ background: sStyle.bg, color: sStyle.color, border: `1px solid ${sStyle.border}` }}>
              {sLabel}
            </span>
            <span className="badge" style={{ background: fitStyle.bg, color: fitStyle.color, fontWeight: 600 }}>
              {fitLabel}
            </span>
            <span className="badge badge-type">{company.size}</span>
          </div>
        </div>
        <div className="company-card-right">
          <div className="company-score">
            <div className="score-num" style={{ color: company.score >= 70 ? "#166534" : company.score >= 60 ? "#5b21b6" : "#94a3b8" }}>
              {company.score}
            </div>
            <div className="score-label">score</div>
          </div>
          <div className={`chevron${expanded ? " open" : ""}`}>›</div>
        </div>
      </div>

      {expanded && (
        <div className="company-expanded">
          <p className="company-description">{company.description}</p>

          <div className="role-filter-row">
            {ROLE_TYPES.map(rt => (
              <button
                key={rt.id}
                className={`role-filter-btn${roleFilter === rt.id ? " active" : ""}`}
                onClick={() => setRoleFilter(rt.id)}
              >
                {rt.label}
              </button>
            ))}
          </div>

          <div className="roles-list">
            {visibleRoles.map((role, i) => {
              const lvlStyle = role.level === "junior"
                ? { bg: "#dcfce7", color: "#166534" }
                : role.level === "intermediaire"
                ? { bg: "#ede9fe", color: "#5b21b6" }
                : { bg: "#fef3c7", color: "#92400e" };
              const lvlLabel = role.level === "junior" ? "Maintenant" : role.level === "intermediaire" ? "2-3 ans" : "5 ans";
              const rtLabel = ROLE_TYPES.find(r => r.id === role.type)?.label || role.type;

              return (
                <div key={i} className="role-item">
                  <div className="role-item-top">
                    <div className="role-title">{role.title}</div>
                    <div className="role-badges">
                      <span className="badge" style={{ background: lvlStyle.bg, color: lvlStyle.color, fontSize: "11px" }}>{lvlLabel}</span>
                      <span className="badge badge-type" style={{ fontSize: "11px" }}>{rtLabel}</span>
                    </div>
                  </div>
                  <div className="role-note">{role.note}</div>
                </div>
              );
            })}
            {visibleRoles.length === 0 && (
              <div className="empty-roles">Aucun rôle dans cette catégorie pour cette entreprise.</div>
            )}
          </div>

          <div className="company-footer">
            <div className="company-recrutement">
              <span className="recru-label">Où postuler : </span>
              {company.recrutement.map((r, i) => (
                <span key={i} className="recru-item">{r}{i < company.recrutement.length - 1 ? " · " : ""}</span>
              ))}
            </div>
            <div className="company-actions">
              <a className="btn-primary" href={company.website} target="_blank" rel="noreferrer">Site web →</a>
              <button className="btn-secondary" onClick={() => onAskStrategy(company)}>
                Stratégie d'approche ✦
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StrategyModal({ company, onClose }) {
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const prompt = `Tu es un expert en développement de carrière dans le secteur privé international en Afrique.

Profil de la candidate : Céline Lefebvre, sociologue spécialiste du handicap et de l'inclusion, formation EHESP santé publique, thèse en cours (Rennes 2), expérience terrain Kinshasa (HI, Délifrance RDC 32 personnes), compétences : coordination, stratégie, analyse contextuelle, production de contenus.

Entreprise cible : ${company.name} (secteur : ${SECTORS.find(s => s.id === company.sector)?.label}, présence RDC : ${company.presence})

Rôles identifiés pour elle : ${company.roles.map(r => r.title).join(", ")}

Donne-lui une stratégie d'approche concrète et personnalisée en 3-4 paragraphes :
1. Comment se positionner (quel angle mettre en avant pour ce secteur spécifique)
2. Par où commencer concrètement (contacts, événements, candidature spontanée...)
3. Ce qu'elle doit préparer ou renforcer avant de postuler
4. Un conseil "insider" sur ce type d'entreprise en RDC

Sois direct, pratique, sans bullshit. Évite les généralités — parle spécifiquement de ${company.name} et de son profil.`;

      const res = await callClaude([{ role: "user", content: prompt }]);
      setResponse(res);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="ai-modal-overlay" onClick={onClose}>
      <div className="ai-modal strategy-modal" onClick={e => e.stopPropagation()}>
        <div className="ai-modal-header">
          <div>
            <div className="ai-modal-title">Stratégie d'approche</div>
            <div className="ai-modal-sub">{company.name}</div>
          </div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        <div className="ai-messages">
          {loading ? (
            <div className="msg msg-assistant">
              <div className="msg-bubble loading">
                <span className="dot" /><span className="dot" /><span className="dot" />
              </div>
            </div>
          ) : (
            <div className="strategy-content">{response}</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Entreprises() {
  const [sectorFilter, setSectorFilter] = useState("all");
  const [fitFilter, setFitFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [activeCompany, setActiveCompany] = useState(null);

  const filtered = COMPANIES.filter(c => {
    if (sectorFilter !== "all" && c.sector !== sectorFilter) return false;
    if (fitFilter !== "all" && c.fit !== fitFilter) return false;
    if (search && !c.name.toLowerCase().includes(search.toLowerCase()) &&
      !c.description.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }).sort((a, b) => b.score - a.score);

  const stats = {
    total: COMPANIES.length,
    junior: COMPANIES.filter(c => c.fit === "junior").length,
    intermediaire: COMPANIES.filter(c => c.fit === "intermediaire").length,
    roles: COMPANIES.reduce((acc, c) => acc + c.roles.length, 0),
  };

  return (
    <div className="veille-wrap">
      <div className="veille-sidebar">
        <div className="veille-sidebar-title">Entreprises internationales</div>

        <div className="sidebar-section">
          <div className="sidebar-label">Vue d'ensemble</div>
          <div className="stat-grid">
            <div className="stat-item"><div className="stat-num">{stats.total}</div><div className="stat-desc">Entreprises</div></div>
            <div className="stat-item"><div className="stat-num green">{stats.junior}</div><div className="stat-desc">Maintenant</div></div>
            <div className="stat-item"><div className="stat-num purple">{stats.intermediaire}</div><div className="stat-desc">2-3 ans</div></div>
            <div className="stat-item"><div className="stat-num">{stats.roles}</div><div className="stat-desc">Rôles</div></div>
          </div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-label">Horizon</div>
          {[
            { id: "all", label: "Toutes" },
            { id: "junior", label: "Maintenant", color: "#166534", bg: "#dcfce7" },
            { id: "intermediaire", label: "Dans 2-3 ans", color: "#5b21b6", bg: "#ede9fe" },
          ].map(f => (
            <button key={f.id}
              className={`sidebar-filter${fitFilter === f.id ? " active" : ""}`}
              style={fitFilter === f.id && f.bg ? { background: f.bg, color: f.color } : {}}
              onClick={() => setFitFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>

        <div className="sidebar-section">
          <div className="sidebar-label">Secteur</div>
          {SECTORS.map(s => {
            const st = SECTOR_STYLES[s.id];
            return (
              <button key={s.id}
                className={`sidebar-filter${sectorFilter === s.id ? " active" : ""}`}
                style={sectorFilter === s.id && st ? { background: st.bg, color: st.color } : {}}
                onClick={() => setSectorFilter(s.id)}>
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="veille-main">
        <div className="veille-header">
          <div className="veille-theme-title" style={{ color: "#1e293b" }}>
            ◈ Entreprises internationales en RDC
          </div>
          <div className="veille-description">
            {stats.total} entreprises cartographiées · {stats.roles} rôles identifiés selon votre profil
          </div>
        </div>

        <div className="main-header" style={{ marginBottom: "1.25rem" }}>
          <div className="search-wrap">
            <span className="search-icon">⌕</span>
            <input className="search-input" placeholder="Rechercher une entreprise..."
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>

        <div className="results-count" style={{ marginBottom: "1rem" }}>
          {filtered.length} entreprise{filtered.length !== 1 ? "s" : ""}
          {sectorFilter !== "all" ? ` · ${SECTORS.find(s => s.id === sectorFilter)?.label}` : ""}
        </div>

        <div className="companies-list">
          {filtered.map(c => (
            <CompanyCard key={c.id} company={c} onAskStrategy={setActiveCompany} />
          ))}
        </div>
      </div>

      {activeCompany && <StrategyModal company={activeCompany} onClose={() => setActiveCompany(null)} />}
    </div>
  );
}
