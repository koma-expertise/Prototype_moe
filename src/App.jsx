import { useState, useCallback, useMemo } from "react";
import {
  Building2, Users, FileText, BarChart3, ShoppingCart,
  DollarSign, Calendar, MessageSquare, FolderOpen, CloudSun, Camera,
  ChevronRight, ChevronDown, Bell, Search, Menu, Plus,
  CheckCircle2, Clock, AlertTriangle,
  Home, LogOut, Eye, Download, Upload,
  MapPin, Truck, Zap,
  ClipboardList, FileCheck, Send,
  Activity, Target, Briefcase,
  HardHat, Ruler, Calculator, Boxes, Receipt, CreditCard,
  Video, Shield, Brain, Layers,
  Hammer, TrendingUp, TrendingDown, X,
  GitBranch, GitMerge, Flag, Filter, ArrowRight,
  LayoutGrid, List, Shuffle, Scale, Pen, RefreshCw,
  Archive, ExternalLink, Star, Hash, Wrench,
  Settings, Copy, Maximize2
} from "lucide-react";

/* ═══════════════════════════════════════════════════
   KOMA EXPERTISE — PORTAIL MOE PREMIUM
   Cockpit de Conception & Coordination Technique
   ═══════════════════════════════════════════════════ */

const C = {
  pri: "#18B7D2", priL: "#E0F5F9", sec: "#6BC0AA", secL: "#E8F5F0",
  dk: "#1D1D1B", dkG: "#374151", g: "#6B7280", lG: "#9CA3AF",
  brd: "#E5E7EB", bgL: "#F9FAFB", w: "#FFFFFF",
  ok: "#10B981", warn: "#F59E0B", err: "#EF4444", info: "#3B82F6",
  purp: "#8B5CF6", rose: "#E11D48",
  moe: "#7C3AED",   // violet profond — accent MOE
  moeL: "#EDE9FE",  // fond violet léger
  moeM: "#A78BFA",  // violet moyen
};

// ─── PHASES CONCEPTION ─────────────────────────────
const PHASES_CONC = ["APS", "APD", "PRO", "DCE", "ACT"];

// ─── DISCIPLINES MOE ───────────────────────────────
const DISCIPLINES = [
  { code: "ARCHI", label: "Architecture", color: C.moe },
  { code: "STRU", label: "Structure", color: "#DC2626" },
  { code: "FLUID", label: "Fluides / CVC", color: "#2563EB" },
  { code: "ELEC", label: "Électricité", color: "#D97706" },
  { code: "VRD", label: "VRD", color: "#059669" },
  { code: "SO", label: "Second Œuvre", color: "#9333EA" },
];

// ─── PROJETS MOE ───────────────────────────────────
const PROJECTS = [
  {
    id: "PRJ-001", nom: "Villa Éden", loc: "Douala – Bonamoussadi", client: "J-P Fouda",
    typo: "Construction neuve", phase: "APD", avEtudes: 62, risque: "Modéré",
    livrProd: 14, livrAtt: 22, valAtt: 3, arbOuv: 2, intCrit: 1,
    prochJalon: "Revue APD", dateJalon: "28/04/2026",
    disciDom: "ARCHI", stabTech: "Stable",
    transmAmoa: 8, transmSpoc: 5, transmMoex: 2,
  },
  {
    id: "PRJ-002", nom: "Résidence Kotto", loc: "Douala – Kotto", client: "M. Ndiaye",
    typo: "Construction neuve", phase: "APS", avEtudes: 28, risque: "Faible",
    livrProd: 4, livrAtt: 16, valAtt: 1, arbOuv: 0, intCrit: 0,
    prochJalon: "Validation APS", dateJalon: "10/05/2026",
    disciDom: "ARCHI", stabTech: "En consolidation",
    transmAmoa: 2, transmSpoc: 0, transmMoex: 0,
  },
  {
    id: "PRJ-005", nom: "Agencement Akwa", loc: "Douala – Akwa", client: "C. Ngono",
    typo: "Aménagement intérieur", phase: "PRO", avEtudes: 85, risque: "Faible",
    livrProd: 11, livrAtt: 13, valAtt: 0, arbOuv: 1, intCrit: 0,
    prochJalon: "DCE Aménagement", dateJalon: "22/04/2026",
    disciDom: "ARCHI", stabTech: "Stable",
    transmAmoa: 9, transmSpoc: 7, transmMoex: 0,
  },
  {
    id: "PRJ-007", nom: "Immeuble R+4 Bastos", loc: "Yaoundé – Bastos", client: "F. Ekani",
    typo: "Construction neuve", phase: "PRO", avEtudes: 71, risque: "Élevé",
    livrProd: 18, livrAtt: 28, valAtt: 5, arbOuv: 4, intCrit: 3,
    prochJalon: "Passage PRO→DCE", dateJalon: "05/05/2026",
    disciDom: "STRU", stabTech: "Sous tension",
    transmAmoa: 12, transmSpoc: 8, transmMoex: 0,
  },
];

// ─── LIVRABLES TECHNIQUES ──────────────────────────
const LIVRABLES = [
  { id: "LIV-001", nom: "Plan de masse", pj: "PRJ-001", disc: "ARCHI", type: "Plan", phase: "APS", ver: "v3", auteur: "Arc. Njoya", date: "12/04", statut: "Validé", completude: 100, visa: "AMOA OK", obs: 0, action: "Archiver" },
  { id: "LIV-002", nom: "Plans RDC 1/50", pj: "PRJ-001", disc: "ARCHI", type: "Plan", phase: "APD", ver: "v2", auteur: "Arc. Njoya", date: "14/04", statut: "En revue", completude: 95, visa: "En attente AMOA", obs: 2, action: "Intégrer retours" },
  { id: "LIV-003", nom: "Note de calcul fondations", pj: "PRJ-001", disc: "STRU", type: "Note", phase: "APD", ver: "v1", auteur: "BET Tchinda", date: "10/04", statut: "En production", completude: 60, visa: "—", obs: 0, action: "Compléter §4.2" },
  { id: "LIV-004", nom: "Plans façades Est/Ouest", pj: "PRJ-001", disc: "ARCHI", type: "Plan", phase: "APD", ver: "v1", auteur: "Arc. Njoya", date: "15/04", statut: "En production", completude: 40, visa: "—", obs: 0, action: "Finaliser côtes" },
  { id: "LIV-005", nom: "Synoptique CVC", pj: "PRJ-001", disc: "FLUID", type: "Synoptique", phase: "APD", ver: "v1", auteur: "BET Fluides", date: "08/04", statut: "Rejeté", completude: 90, visa: "Refusé AMOA", obs: 3, action: "Corriger débit §2" },
  { id: "LIV-006", nom: "CCTP Gros Œuvre", pj: "PRJ-007", disc: "STRU", type: "CCTP", phase: "PRO", ver: "v2", auteur: "BET Tchinda", date: "16/04", statut: "En revue", completude: 100, visa: "En attente AMOA", obs: 1, action: "Attendre visa" },
  { id: "LIV-007", nom: "Plans structure R+1 à R+4", pj: "PRJ-007", disc: "STRU", type: "Plan", phase: "PRO", ver: "v3", auteur: "BET Tchinda", date: "15/04", statut: "Validé", completude: 100, visa: "AMOA OK", obs: 0, action: "Transmettre MOEX" },
  { id: "LIV-008", nom: "DQE Électricité", pj: "PRJ-007", disc: "ELEC", type: "DQE", phase: "PRO", ver: "v1", auteur: "EL-Tech", date: "13/04", statut: "En production", completude: 55, visa: "—", obs: 0, action: "Attente tarifs fournisseur" },
  { id: "LIV-009", nom: "Plan aménagement cuisine", pj: "PRJ-005", disc: "ARCHI", type: "Plan", phase: "PRO", ver: "v2", auteur: "Archi Design", date: "16/04", statut: "Validé", completude: 100, visa: "Client OK", obs: 0, action: "Archiver" },
  { id: "LIV-010", nom: "Détails menuiseries", pj: "PRJ-005", disc: "SO", type: "Détail", phase: "PRO", ver: "v1", auteur: "Archi Design", date: "14/04", statut: "En revue", completude: 90, visa: "En attente AMOA", obs: 1, action: "Préciser quincaillerie" },
  { id: "LIV-011", nom: "Plan distribution R+2", pj: "PRJ-002", disc: "ARCHI", type: "Plan", phase: "APS", ver: "v1", auteur: "Arc. Njoya", date: "16/04", statut: "En production", completude: 35, visa: "—", obs: 0, action: "Compléter SDB" },
  { id: "LIV-012", nom: "Note VRD assainissement", pj: "PRJ-007", disc: "VRD", type: "Note", phase: "PRO", ver: "v1", auteur: "VRD Conseil", date: "11/04", statut: "En revue", completude: 100, visa: "En attente AMOA", obs: 2, action: "Vérifier pentes" },
];

// ─── ARBITRAGES & INTERFACES ───────────────────────
const ARBITRAGES = [
  { id: "ARB-001", pj: "PRJ-007", sujet: "Conflit réservations structure / gaines CVC au R+3", lots: ["Structure", "Fluides"], criticite: "Critique", impact: "Retard DCE +5j si non résolu", options: "Option A: déplacer gaine · Option B: modifier trémie", recoMoe: "Option B — moindre impact structurel", decisionnaire: "AMOA + Client", echeance: "22/04", statut: "Ouvert" },
  { id: "ARB-002", pj: "PRJ-007", sujet: "Choix système fondation: semelles filantes vs radier", lots: ["Structure", "VRD"], criticite: "Majeur", impact: "Écart coût +8M FCFA / délai +10j", options: "Semelles filantes (éco) · Radier (sécu sismique)", recoMoe: "Radier — sol argileux confirmé par géotech", decisionnaire: "AMOA", echeance: "25/04", statut: "Ouvert" },
  { id: "ARB-003", pj: "PRJ-001", sujet: "Interface façade / menuiserie alu — joint de dilatation", lots: ["Architecture", "Second Œuvre"], criticite: "Modéré", impact: "Risque infiltration si non traité", options: "Joint silicone · Bavette alu · Double joint", recoMoe: "Bavette alu — durabilité supérieure", decisionnaire: "MOE (interne)", echeance: "20/04", statut: "Ouvert" },
  { id: "ARB-004", pj: "PRJ-007", sujet: "Dimensionnement groupe électrogène vs solaire hybride", lots: ["Électricité"], criticite: "Majeur", impact: "Coût +12M · Autonomie 72h vs 24h", options: "GE 100kVA · Solaire hybride · GE 60kVA + solaire", recoMoe: "GE 60kVA + solaire — meilleur TCO", decisionnaire: "Client + AMOA", echeance: "30/04", statut: "Ouvert" },
  { id: "ARB-005", pj: "PRJ-005", sujet: "Épaisseur cloison cuisine — impact sur plan d'aménagement", lots: ["Architecture", "Second Œuvre"], criticite: "Mineur", impact: "Ajustement plan +2j", options: "Cloison 7cm · Cloison 10cm", recoMoe: "Cloison 7cm — gain espace", decisionnaire: "MOE (interne)", echeance: "18/04", statut: "En cours" },
  { id: "ARB-006", pj: "PRJ-001", sujet: "Positionnement escalier principal — variante hélicoïdale", lots: ["Architecture", "Structure"], criticite: "Modéré", impact: "Modification plans R+1, impact structure", options: "Droit 2 volées · Hélicoïdal · Quart tournant", recoMoe: "Quart tournant — compromis espace/structure", decisionnaire: "Client", echeance: "28/04", statut: "Résolu" },
];

// ─── VISAS & COMMENTAIRES ──────────────────────────
const VISAS = [
  { id: "VIS-001", doc: "Plans RDC 1/50", pj: "PRJ-001", phase: "APD", ver: "v2", auteur: "S. Kamga (AMOA)", criticite: "Majeur", date: "14/04", statut: "À corriger", commentaire: "Côtes sanitaires manquantes sur SDB2. Revoir réservation VMC.", action: "Corriger et re-soumettre" },
  { id: "VIS-002", doc: "Synoptique CVC", pj: "PRJ-001", phase: "APD", ver: "v1", auteur: "S. Kamga (AMOA)", criticite: "Bloquant", date: "09/04", statut: "À corriger", commentaire: "Débit insuffisant zone salon (norme NC 12.1). Dimensionnement à reprendre.", action: "Reprendre calcul débit" },
  { id: "VIS-003", doc: "CCTP Gros Œuvre", pj: "PRJ-007", phase: "PRO", ver: "v2", auteur: "S. Kamga (AMOA)", criticite: "Mineur", date: "16/04", statut: "À lire", commentaire: "Article 3.4 — préciser granulométrie béton. Référence norme à ajouter.", action: "Compléter article" },
  { id: "VIS-004", doc: "Note VRD assainissement", pj: "PRJ-007", phase: "PRO", ver: "v1", auteur: "S. Kamga (AMOA)", criticite: "Majeur", date: "12/04", statut: "À corriger", commentaire: "Pente réseau EP insuffisante (< 1%). Risque stagnation aval regard R3.", action: "Reprendre profil en long" },
  { id: "VIS-005", doc: "Détails menuiseries", pj: "PRJ-005", phase: "PRO", ver: "v1", auteur: "S. Kamga (AMOA)", criticite: "Mineur", date: "15/04", statut: "À lire", commentaire: "Préciser référence quincaillerie et type de vitrage.", action: "Compléter fiche technique" },
  { id: "VIS-006", doc: "Plan de masse", pj: "PRJ-001", phase: "APS", ver: "v3", auteur: "S. Kamga (AMOA)", criticite: "—", date: "10/04", statut: "Validé", commentaire: "Conforme. Visa favorable.", action: "—" },
  { id: "VIS-007", doc: "Plans structure R+1 à R+4", pj: "PRJ-007", phase: "PRO", ver: "v3", auteur: "S. Kamga (AMOA)", criticite: "—", date: "16/04", statut: "Validé", commentaire: "Validé sans réserve.", action: "—" },
];

// ─── GED TECHNIQUE ─────────────────────────────────
const GED_DOCS = [
  { id: "DOC-001", nom: "Plan de masse v3", cat: "Plan", pj: "PRJ-001", phase: "APS", disc: "ARCHI", ver: "v3", date: "12/04", auteur: "Arc. Njoya", statut: "Validé", transmission: "AMOA ✓ · SPOC ✓", actif: true },
  { id: "DOC-002", nom: "Plans RDC 1/50 v2", cat: "Plan", pj: "PRJ-001", phase: "APD", disc: "ARCHI", ver: "v2", date: "14/04", auteur: "Arc. Njoya", statut: "En revue", transmission: "AMOA", actif: true },
  { id: "DOC-003", nom: "Plans RDC 1/50 v1", cat: "Plan", pj: "PRJ-001", phase: "APD", disc: "ARCHI", ver: "v1", date: "02/04", auteur: "Arc. Njoya", statut: "Obsolète", transmission: "—", actif: false },
  { id: "DOC-004", nom: "Note calcul fondations v1", cat: "Note", pj: "PRJ-001", phase: "APD", disc: "STRU", ver: "v1", date: "10/04", auteur: "BET Tchinda", statut: "En production", transmission: "—", actif: true },
  { id: "DOC-005", nom: "Synoptique CVC v1", cat: "Synoptique", pj: "PRJ-001", phase: "APD", disc: "FLUID", ver: "v1", date: "08/04", auteur: "BET Fluides", statut: "Rejeté", transmission: "—", actif: true },
  { id: "DOC-006", nom: "CCTP Gros Œuvre v2", cat: "CCTP", pj: "PRJ-007", phase: "PRO", disc: "STRU", ver: "v2", date: "16/04", auteur: "BET Tchinda", statut: "En revue", transmission: "AMOA", actif: true },
  { id: "DOC-007", nom: "Plans structure R+1→R+4 v3", cat: "Plan", pj: "PRJ-007", phase: "PRO", disc: "STRU", ver: "v3", date: "15/04", auteur: "BET Tchinda", statut: "Validé", transmission: "AMOA ✓ · SPOC ✓", actif: true },
  { id: "DOC-008", nom: "DQE Électricité v1", cat: "DQE", pj: "PRJ-007", phase: "PRO", disc: "ELEC", ver: "v1", date: "13/04", auteur: "EL-Tech", statut: "En production", transmission: "—", actif: true },
  { id: "DOC-009", nom: "Plan aménagement cuisine v2", cat: "Plan", pj: "PRJ-005", phase: "PRO", disc: "ARCHI", ver: "v2", date: "16/04", auteur: "Archi Design", statut: "Validé", transmission: "AMOA ✓ · Client ✓", actif: true },
  { id: "DOC-010", nom: "Détails menuiseries v1", cat: "Détail", pj: "PRJ-005", phase: "PRO", disc: "SO", ver: "v1", date: "14/04", auteur: "Archi Design", statut: "En revue", transmission: "AMOA", actif: true },
  { id: "DOC-011", nom: "Note VRD assainissement v1", cat: "Note", pj: "PRJ-007", phase: "PRO", disc: "VRD", ver: "v1", date: "11/04", auteur: "VRD Conseil", statut: "En revue", transmission: "AMOA", actif: true },
  { id: "DOC-012", nom: "Plan distribution R+2 v1", cat: "Plan", pj: "PRJ-002", phase: "APS", disc: "ARCHI", ver: "v1", date: "16/04", auteur: "Arc. Njoya", statut: "En production", transmission: "—", actif: true },
];

// ─── MESSAGES COORDINATION ─────────────────────────
const COORD_MSGS = [
  { id: "MSG-001", pj: "PRJ-007", from: "S. Kamga", role: "AMOA", sujet: "Réservations R+3 — conflit gaines", type: "Arbitrage", priorite: "Haute", piece: "LIV-006", date: "16/04 14:30", preview: "Le conflit réservations / gaines CVC au R+3 doit être tranché avant vendredi..." },
  { id: "MSG-002", pj: "PRJ-001", from: "S. Kamga", role: "AMOA", sujet: "Visa plans RDC — retours", type: "Visa", priorite: "Normale", piece: "LIV-002", date: "14/04 11:15", preview: "2 observations sur les plans RDC v2. Côtes SDB2 à compléter..." },
  { id: "MSG-003", pj: "PRJ-007", from: "M. Atangana", role: "SPOC", sujet: "Client Ekani — choix fondations", type: "Décision client", priorite: "Haute", piece: "ARB-002", date: "15/04 16:00", preview: "Le client souhaite un comparatif détaillé des 2 options avant de valider..." },
  { id: "MSG-004", pj: "PRJ-001", from: "BET Fluides", role: "BE partenaire", sujet: "Reprise synoptique CVC — question", type: "Technique", priorite: "Normale", piece: "LIV-005", date: "16/04 09:45", preview: "Nous reprenons le calcul débit salon. Pouvez-vous confirmer le volume exact ?" },
  { id: "MSG-005", pj: "PRJ-005", from: "C. Ngono", role: "Client", sujet: "Validation aménagement — OK", type: "Validation", priorite: "Basse", piece: "LIV-009", date: "16/04 17:00", preview: "Plan cuisine validé. Merci pour les ajustements rapides." },
  { id: "MSG-006", pj: "PRJ-007", from: "Bati-Plus", role: "MOEX", sujet: "Question détail ancrage façade", type: "Terrain", priorite: "Haute", piece: "—", date: "16/04 10:20", preview: "Le détail d'ancrage façade sur plan PRO n'est pas clair. Besoin coupe 1/10..." },
];

/* ═══════════════════════════════════════════════════
   COMPOSANTS DE BASE — DESIGN SYSTEM
   ═══════════════════════════════════════════════════ */

function Badge({ children, v = "default", s = "sm" }) {
  const m = {
    default: { bg: C.moeL, c: "#5B21B6" },
    success: { bg: "#D1FAE5", c: "#065F46" },
    warning: { bg: "#FEF3C7", c: "#92400E" },
    danger: { bg: "#FEE2E2", c: "#991B1B" },
    info: { bg: "#DBEAFE", c: "#1E40AF" },
    purple: { bg: "#EDE9FE", c: "#5B21B6" },
    dark: { bg: "#F3F4F6", c: "#1F2937" },
    active: { bg: C.secL, c: "#4FA08B" },
    critical: { bg: "#FEE2E2", c: "#DC2626" },
    moe: { bg: C.moeL, c: C.moe },
  };
  const st = m[v] || m.default;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 3, padding: s === "xs" ? "1px 5px" : "2px 9px", borderRadius: 20, fontSize: s === "xs" ? 9 : 10, fontWeight: 600, background: st.bg, color: st.c, whiteSpace: "nowrap", letterSpacing: 0.2 }}>
      {children}
    </span>
  );
}

function SB({ s }) {
  const m = {
    "Validé": "success", "Validée": "success", "AMOA OK": "success", "Client OK": "success",
    "En revue": "info", "En production": "purple", "En cours": "info", "En attente": "warning",
    "Rejeté": "danger", "Refusé": "danger", "Refusé AMOA": "danger",
    "À corriger": "danger", "À lire": "warning",
    "Ouvert": "warning", "Résolu": "success",
    "Critique": "critical", "Majeur": "danger", "Modéré": "warning", "Mineur": "dark", "Faible": "success",
    "Élevé": "danger",
    "Obsolète": "dark",
    "Bloquant": "critical",
    "En attente AMOA": "warning",
    "Re-soumis": "info",
    "Stable": "success", "En consolidation": "warning", "Sous tension": "danger",
    "Brouillon": "dark",
  };
  return (<Badge v={m[s] || "default"}>{s}</Badge>);
}

function Kpi({ icon: I, label, value, sub, trend, color = C.moe }) {
  return (
    <div style={{ background: C.w, borderRadius: 10, padding: "12px 14px", border: "1px solid " + C.brd, flex: 1, minWidth: 130 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ width: 28, height: 28, borderRadius: 7, background: color + "12", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <I size={13} color={color} />
        </div>
        {trend !== undefined && (
          <span style={{ fontSize: 10, fontWeight: 600, color: trend >= 0 ? C.ok : C.err, display: "flex", alignItems: "center", gap: 1 }}>
            {trend >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}{Math.abs(trend)}%
          </span>
        )}
      </div>
      <div style={{ fontSize: 18, fontWeight: 800, color: C.dk, marginTop: 6 }}>{value}</div>
      <div style={{ fontSize: 10, color: C.g, marginTop: 1 }}>{label}</div>
      {sub && (<div style={{ fontSize: 9, color: C.lG }}>{sub}</div>)}
    </div>
  );
}

function Pr({ value, h = 5, color }) {
  const c = color || (value >= 80 ? C.ok : value >= 40 ? C.moe : C.warn);
  return (
    <div style={{ width: "100%", background: "#F3F4F6", borderRadius: h, height: h, overflow: "hidden" }}>
      <div style={{ width: Math.min(100, value) + "%", height: "100%", borderRadius: h, background: c, transition: "width 0.4s" }} />
    </div>
  );
}

function Cd({ children, style: es, onClick, accent }) {
  return (
    <div onClick={onClick} style={{
      background: C.w, borderRadius: 10, padding: 16,
      border: "1px solid " + C.brd,
      borderTop: accent ? "3px solid " + accent : undefined,
      cursor: onClick ? "pointer" : "default", ...es
    }}>
      {children}
    </div>
  );
}

function Bt({ children, v = "primary", icon: I, onClick, small }) {
  const p = v === "primary";
  return (
    <button onClick={onClick} style={{
      display: "inline-flex", alignItems: "center", gap: 4, borderRadius: 6, fontWeight: 600,
      cursor: "pointer", fontSize: small ? 10 : 11, padding: small ? "3px 8px" : "5px 11px",
      background: p ? C.moe : C.bgL, color: p ? "#fff" : C.dkG,
      border: p ? "none" : "1px solid " + C.brd
    }}>
      {I && (<I size={small ? 10 : 12} />)}{children}
    </button>
  );
}

function ST({ children, icon: I, right }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {I && <I size={14} color={C.moe} />}
        <h3 style={{ fontSize: 13, fontWeight: 700, color: C.dk, margin: 0 }}>{children}</h3>
      </div>
      {right}
    </div>
  );
}

function Tbl({ cols, data, compact }) {
  return (
    <div style={{ overflowX: "auto", borderRadius: 8, border: "1px solid " + C.brd }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: compact ? 10 : 11 }}>
        <thead>
          <tr style={{ background: C.bgL }}>
            {cols.map((c, i) => (
              <th key={i} style={{ padding: compact ? "6px 8px" : "8px 10px", textAlign: "left", fontWeight: 600, color: C.g, fontSize: 9, textTransform: "uppercase", letterSpacing: 0.5, borderBottom: "1px solid " + C.brd }}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((r, ri) => (
            <tr key={ri} style={{ borderBottom: ri < data.length - 1 ? "1px solid " + C.brd : "none" }}>
              {cols.map((c, ci) => (
                <td key={ci} style={{ padding: compact ? "6px 8px" : "8px 10px", color: C.dkG }}>
                  {c.render ? c.render(r) : r[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PhaseChip({ phase, active }) {
  const idx = PHASES_CONC.indexOf(phase);
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
      {PHASES_CONC.map((ph, i) => (
        <div key={ph} style={{
          padding: "2px 7px", borderRadius: 4, fontSize: 9, fontWeight: 700,
          background: ph === phase ? C.moe : i < idx ? C.ok + "14" : C.bgL,
          color: ph === phase ? "#fff" : i < idx ? C.ok : C.lG,
          border: "1px solid " + (ph === phase ? C.moe : i < idx ? C.ok + "30" : C.brd),
        }}>
          {ph}
        </div>
      ))}
    </div>
  );
}

function DiscBadge({ code }) {
  const d = DISCIPLINES.find(x => x.code === code);
  if (!d) return null;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 3, padding: "1px 7px", borderRadius: 4, fontSize: 9, fontWeight: 600, background: d.color + "12", color: d.color, border: "1px solid " + d.color + "25" }}>
      {d.label}
    </span>
  );
}

function AlertRow({ icon: I, text, color, tag }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 10px", borderRadius: 6, background: color + "06", marginBottom: 4, borderLeft: "3px solid " + color }}>
      <I size={12} color={color} style={{ flexShrink: 0 }} />
      <span style={{ flex: 1, fontSize: 11, color: C.dkG, lineHeight: 1.4 }}>{text}</span>
      {tag && <Badge v={tag.v || "default"} s="xs">{tag.label}</Badge>}
    </div>
  );
}

function MiniStat({ label, value, color }) {
  return (
    <div style={{ padding: "4px 8px", borderRadius: 4, background: (color || C.moe) + "08", textAlign: "center", minWidth: 60 }}>
      <div style={{ fontSize: 14, fontWeight: 800, color: color || C.moe }}>{value}</div>
      <div style={{ fontSize: 8, color: C.g, marginTop: 1 }}>{label}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   NAVIGATION MOE
   ═══════════════════════════════════════════════════ */

const MOE_NAV = [
  { k: "cockpit", l: "Cockpit MOE", i: LayoutGrid },
  { k: "projets", l: "Mes Projets", i: Layers },
  { k: "phases", l: "Phases & Planning", i: Calendar },
  { k: "livrables", l: "Livrables", i: FileText },
  { k: "interfaces", l: "Interfaces & Arbitrages", i: GitMerge },
  { k: "visas", l: "Visas & Commentaires", i: Eye },
  { k: "ged", l: "GED Technique", i: FolderOpen },
  { k: "coord", l: "Coordination", i: MessageSquare },
  { k: "kpi", l: "KPI & Analytics", i: BarChart3 },
  { k: "ia", l: "IA KOMA", i: Brain },
];

/* ═══════════════════════════════════════════════════
   PAGE 1 — COCKPIT MOE
   ═══════════════════════════════════════════════════ */

function PageCockpit() {
  const totalLivr = LIVRABLES.length;
  const enProd = LIVRABLES.filter(l => l.statut === "En production").length;
  const enRevue = LIVRABLES.filter(l => l.statut === "En revue").length;
  const valides = LIVRABLES.filter(l => l.statut === "Validé").length;
  const rejetes = LIVRABLES.filter(l => l.statut === "Rejeté").length;
  const arbOuv = ARBITRAGES.filter(a => a.statut === "Ouvert").length;
  const visaAtt = VISAS.filter(v => v.statut === "À corriger" || v.statut === "À lire").length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontSize: 10, color: C.moe, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>Cockpit MOE</div>
          <h2 style={{ fontSize: 20, fontWeight: 800, color: C.dk, margin: "2px 0 0" }}>Tour de contrôle — Conception</h2>
          <p style={{ fontSize: 11, color: C.g, margin: "2px 0 0" }}>Jeudi 17 Avril 2026 · 4 projets actifs</p>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <Bt icon={RefreshCw} v="ghost" small>Actualiser</Bt>
          <Bt icon={Download} v="ghost" small>Export</Bt>
        </div>
      </div>

      {/* KPI EXÉCUTIF */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Kpi icon={Layers} label="Projets suivis" value="4" sub="2 en phase PRO" />
        <Kpi icon={FileText} label="Livrables en production" value={String(enProd)} color={C.moe} />
        <Kpi icon={Eye} label="En revue AMOA" value={String(enRevue)} color={C.info} />
        <Kpi icon={CheckCircle2} label="Validés" value={String(valides)} color={C.ok} trend={15} />
        <Kpi icon={X} label="Rejetés / à corriger" value={String(rejetes)} color={C.err} />
        <Kpi icon={GitMerge} label="Interfaces critiques" value="3" color={C.err} />
        <Kpi icon={Scale} label="Arbitrages ouverts" value={String(arbOuv)} color={C.warn} />
        <Kpi icon={Clock} label="Visas en attente" value={String(visaAtt)} color={C.warn} />
      </div>

      {/* PRIORITÉS DU JOUR + CHARGE */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Cd accent={C.moe}>
          <ST icon={Flag}>Priorités du jour</ST>
          <AlertRow icon={AlertTriangle} text="Synoptique CVC rejeté — reprendre calcul débit salon (PRJ-001)" color={C.err} tag={{ label: "Bloquant", v: "critical" }} />
          <AlertRow icon={Pen} text="Plans RDC v2 — côtes SDB2 manquantes, corriger avant re-soumission" color={C.warn} tag={{ label: "Correction", v: "warning" }} />
          <AlertRow icon={GitMerge} text="Conflit réservations structure/CVC R+3 (PRJ-007) — arbitrage urgent" color={C.err} tag={{ label: "Interface", v: "danger" }} />
          <AlertRow icon={Eye} text="Visa AMOA CCTP Gros Œuvre v2 — en attente depuis 1j" color={C.info} tag={{ label: "Visa", v: "info" }} />
          <AlertRow icon={ArrowRight} text="Passage APD→PRO Villa Éden — 3 livrables encore en production" color={C.moe} tag={{ label: "Phase", v: "moe" }} />
          <AlertRow icon={FileText} text="Note VRD assainissement — pentes EP à reprendre (PRJ-007)" color={C.warn} tag={{ label: "Correction", v: "warning" }} />
          <AlertRow icon={Archive} text="Plans structure R+1→R+4 validés — transmettre MOEX" color={C.ok} tag={{ label: "Transmission", v: "success" }} />
        </Cd>

        <Cd accent={C.info}>
          <ST icon={BarChart3}>Charge de production</ST>
          <div style={{ marginBottom: 10 }}>
            {PROJECTS.map(p => (
              <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", borderBottom: "1px solid " + C.brd }}>
                <span style={{ fontSize: 10, fontWeight: 600, color: C.dk, minWidth: 120 }}>{p.nom}</span>
                <div style={{ flex: 1 }}><Pr value={(p.livrProd / p.livrAtt) * 100} h={6} /></div>
                <span style={{ fontSize: 10, fontWeight: 700, color: C.moe, minWidth: 40, textAlign: "right" }}>{p.livrProd}/{p.livrAtt}</span>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 10, color: C.g, marginBottom: 6, fontWeight: 600 }}>Discipline la plus chargée</div>
          <div style={{ display: "flex", gap: 6 }}>
            {[{ d: "ARCHI", n: 7 }, { d: "STRU", n: 4 }, { d: "FLUID", n: 1 }, { d: "ELEC", n: 1 }, { d: "VRD", n: 1 }, { d: "SO", n: 1 }].map(x => {
              const disc = DISCIPLINES.find(dd => dd.code === x.d);
              return (
                <div key={x.d} style={{ padding: "3px 7px", borderRadius: 4, background: disc.color + "10", fontSize: 9, fontWeight: 700, color: disc.color }}>
                  {disc.label.split(" ")[0]} ({x.n})
                </div>
              );
            })}
          </div>
        </Cd>
      </div>

      {/* PROJETS SOUS SURVEILLANCE */}
      <Cd>
        <ST icon={AlertTriangle}>Projets sous surveillance</ST>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 10 }}>
          {PROJECTS.map(p => (
            <div key={p.id} style={{ border: "1px solid " + (p.risque === "Élevé" ? C.err + "40" : C.brd), borderRadius: 8, padding: 12, background: p.risque === "Élevé" ? C.err + "03" : C.w }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <div>
                  <span style={{ fontFamily: "monospace", fontSize: 9, color: C.moe }}>{p.id}</span>
                  <div style={{ fontSize: 13, fontWeight: 700, color: C.dk }}>{p.nom}</div>
                  <div style={{ fontSize: 10, color: C.g }}><MapPin size={9} style={{ display: "inline" }} /> {p.loc}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 3 }}>
                  <SB s={p.risque} />
                  <Badge v="purple" s="xs">{p.typo}</Badge>
                </div>
              </div>
              <PhaseChip phase={p.phase} />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, marginBottom: 3 }}>
                <span style={{ fontSize: 10, color: C.g }}>Avancement études</span>
                <span style={{ fontSize: 10, fontWeight: 700, color: C.moe }}>{p.avEtudes}%</span>
              </div>
              <Pr value={p.avEtudes} h={5} />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 4, marginTop: 8 }}>
                <MiniStat label="Livrables" value={p.livrProd + "/" + p.livrAtt} color={C.moe} />
                <MiniStat label="Valid. att." value={String(p.valAtt)} color={p.valAtt > 2 ? C.warn : C.ok} />
                <MiniStat label="Arbitrages" value={String(p.arbOuv)} color={p.arbOuv > 2 ? C.err : C.ok} />
                <MiniStat label="Interfaces" value={String(p.intCrit)} color={p.intCrit > 0 ? C.err : C.ok} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, padding: "4px 6px", borderRadius: 4, background: C.bgL }}>
                <span style={{ fontSize: 9, color: C.g }}>Prochain jalon</span>
                <span style={{ fontSize: 9, fontWeight: 700, color: C.dk }}>{p.prochJalon} — {p.dateJalon}</span>
              </div>
            </div>
          ))}
        </div>
      </Cd>

      {/* SYNTHÈSE MOE DU JOUR */}
      <Cd style={{ background: C.moe + "04", border: "1px solid " + C.moe + "18" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
          <Brain size={14} color={C.moe} />
          <span style={{ fontSize: 12, fontWeight: 700, color: C.dk }}>Synthèse MOE du jour</span>
        </div>
        <div style={{ fontSize: 11, color: C.dkG, lineHeight: 1.7 }}>
          <b>PRJ-007 (Immeuble Bastos)</b> reste le projet le plus exigeant : 4 arbitrages ouverts dont un conflit structure/CVC critique au R+3. Le passage PRO→DCE prévu le 05/05 est conditionné par la résolution de l'interface réservations et la validation du CCTP GO. <b>PRJ-001 (Villa Éden)</b> nécessite la correction du synoptique CVC (rejeté) et la reprise des côtes plans RDC avant re-soumission AMOA. Plans structure R+1→R+4 validés côté Bastos — à transmettre au MOEX sans délai. <b>PRJ-005</b> proche de la clôture PRO — reste 2 livrables. <b>PRJ-002</b> en phase APS, rythme normal, aucun blocage.
        </div>
      </Cd>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   PAGE 2 — MES PROJETS
   ═══════════════════════════════════════════════════ */

function PageProjets() {
  const [filtre, setFiltre] = useState("Tous");

  const filtered = filtre === "Tous" ? PROJECTS
    : filtre === "Risque élevé" ? PROJECTS.filter(p => p.risque === "Élevé")
    : filtre === "Arbitrage ouvert" ? PROJECTS.filter(p => p.arbOuv > 0)
    : PROJECTS.filter(p => p.phase === filtre);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div>
        <div style={{ fontSize: 10, color: C.moe, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>Portefeuille MOE</div>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: C.dk, margin: "2px 0 0" }}>Mes Projets</h2>
        <p style={{ fontSize: 11, color: C.g, margin: "2px 0 0" }}>4 projets · Vue production & coordination</p>
      </div>

      <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
        {["Tous", "APS", "APD", "PRO", "DCE", "Risque élevé", "Arbitrage ouvert"].map(f => (
          <button key={f} onClick={() => setFiltre(f)} style={{
            padding: "4px 10px", borderRadius: 5, fontSize: 10, fontWeight: 600, cursor: "pointer",
            background: filtre === f ? C.moe : C.bgL, color: filtre === f ? "#fff" : C.g,
            border: filtre === f ? "none" : "1px solid " + C.brd,
          }}>{f}</button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Kpi icon={Layers} label="Projets" value={String(PROJECTS.length)} color={C.moe} />
        <Kpi icon={FileText} label="Livrables total" value={String(LIVRABLES.length)} color={C.info} />
        <Kpi icon={Scale} label="Arbitrages ouverts" value={String(ARBITRAGES.filter(a => a.statut === "Ouvert").length)} color={C.warn} />
        <Kpi icon={AlertTriangle} label="Projets sous tension" value="1" color={C.err} />
      </div>

      <Tbl cols={[
        { key: "id", label: "Réf.", render: r => <span style={{ fontFamily: "monospace", fontSize: 9, color: C.moe, fontWeight: 600 }}>{r.id}</span> },
        { key: "nom", label: "Projet", render: r => <div><div style={{ fontWeight: 700 }}>{r.nom}</div><div style={{ fontSize: 9, color: C.g }}>{r.loc}</div></div> },
        { key: "phase", label: "Phase", render: r => <Badge v="purple">{r.phase}</Badge> },
        { key: "disciDom", label: "Discipline", render: r => <DiscBadge code={r.disciDom} /> },
        { key: "avEtudes", label: "Production", render: r => <div style={{ display: "flex", alignItems: "center", gap: 5, minWidth: 80 }}><Pr value={r.avEtudes} h={5} /><span style={{ fontSize: 9, fontWeight: 700 }}>{r.avEtudes}%</span></div> },
        { key: "livrProd", label: "Livrables", render: r => <span style={{ fontWeight: 700 }}>{r.livrProd}/{r.livrAtt}</span> },
        { key: "valAtt", label: "Valid. att.", render: r => <span style={{ fontWeight: 700, color: r.valAtt > 0 ? C.warn : C.ok }}>{r.valAtt}</span> },
        { key: "arbOuv", label: "Arbitr.", render: r => <span style={{ fontWeight: 700, color: r.arbOuv > 0 ? C.err : C.ok }}>{r.arbOuv}</span> },
        { key: "stabTech", label: "Stabilité", render: r => <SB s={r.stabTech} /> },
        { key: "prochJalon", label: "Prochain jalon", render: r => <div><div style={{ fontSize: 10, fontWeight: 600 }}>{r.prochJalon}</div><div style={{ fontSize: 9, color: C.g }}>{r.dateJalon}</div></div> },
      ]} data={filtered} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   PAGE 3 — PHASES & PLANNING ÉTUDES
   ═══════════════════════════════════════════════════ */

function PagePhases() {
  const phasesData = [
    { phase: "APS", projets: [{ nom: "Résidence Kotto", id: "PRJ-002", av: 28, att: 6, rec: 2, val: 0, bloq: 0, jalon: "Validation APS — 10/05" }] },
    { phase: "APD", projets: [{ nom: "Villa Éden", id: "PRJ-001", av: 62, att: 8, rec: 5, val: 3, bloq: 1, jalon: "Revue APD — 28/04" }] },
    { phase: "PRO", projets: [
      { nom: "Agencement Akwa", id: "PRJ-005", av: 85, att: 5, rec: 4, val: 3, bloq: 0, jalon: "DCE Aménagement — 22/04" },
      { nom: "Immeuble Bastos", id: "PRJ-007", av: 71, att: 12, rec: 8, val: 3, bloq: 2, jalon: "Passage PRO→DCE — 05/05" },
    ]},
    { phase: "DCE", projets: [] },
    { phase: "ACT", projets: [] },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div>
        <div style={{ fontSize: 10, color: C.moe, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>Planning Études</div>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: C.dk, margin: "2px 0 0" }}>Phases & Planning Études</h2>
        <p style={{ fontSize: 11, color: C.g, margin: "2px 0 0" }}>Ossature technique des projets · APS → ACT</p>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Kpi icon={Calendar} label="Projets en APS" value="1" color={C.info} />
        <Kpi icon={Calendar} label="Projets en APD" value="1" color={C.moe} />
        <Kpi icon={Calendar} label="Projets en PRO" value="2" color={C.ok} />
        <Kpi icon={AlertTriangle} label="Passages bloqués" value="1" color={C.err} sub="PRJ-001 APD→PRO" />
      </div>

      {phasesData.map(pd => (
        <Cd key={pd.phase} accent={pd.projets.length > 0 ? C.moe : undefined} style={{ opacity: pd.projets.length === 0 ? 0.45 : 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: pd.projets.length > 0 ? 10 : 0 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: C.moe + "12", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: C.moe }}>{pd.phase}</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.dk }}>{pd.phase === "APS" ? "Avant-Projet Sommaire" : pd.phase === "APD" ? "Avant-Projet Définitif" : pd.phase === "PRO" ? "Études de Projet" : pd.phase === "DCE" ? "Dossier Consultation Entreprises" : "Assistance Contrats Travaux"}</div>
              <div style={{ fontSize: 10, color: C.g }}>{pd.projets.length} projet{pd.projets.length > 1 ? "s" : ""} en cours</div>
            </div>
          </div>
          {pd.projets.map(pj => (
            <div key={pj.id} style={{ padding: 10, borderRadius: 7, border: "1px solid " + C.brd, background: C.bgL, marginBottom: 6 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontFamily: "monospace", fontSize: 9, color: C.moe }}>{pj.id}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: C.dk }}>{pj.nom}</span>
                </div>
                <Badge v="moe">{pj.jalon}</Badge>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                <span style={{ fontSize: 10, color: C.g }}>Avancement phase</span>
                <span style={{ fontSize: 10, fontWeight: 700, color: C.moe }}>{pj.av}%</span>
              </div>
              <Pr value={pj.av} h={6} />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6, marginTop: 8 }}>
                <MiniStat label="Attendus" value={String(pj.att)} color={C.g} />
                <MiniStat label="Reçus" value={String(pj.rec)} color={C.info} />
                <MiniStat label="Validés" value={String(pj.val)} color={C.ok} />
                <MiniStat label="Bloquants" value={String(pj.bloq)} color={pj.bloq > 0 ? C.err : C.ok} />
                <MiniStat label="Restants" value={String(pj.att - pj.rec)} color={C.warn} />
              </div>
              {pj.bloq > 0 && (
                <div style={{ marginTop: 6, padding: "4px 8px", borderRadius: 4, background: C.err + "06", fontSize: 10, color: C.err, fontWeight: 600 }}>
                  ⚠ {pj.bloq} livrable(s) bloquant(s) le passage de phase
                </div>
              )}
            </div>
          ))}
          {pd.projets.length === 0 && (
            <div style={{ fontSize: 10, color: C.lG, fontStyle: "italic", marginTop: 4 }}>Aucun projet en phase {pd.phase} actuellement</div>
          )}
        </Cd>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   PAGE 4 — LIVRABLES TECHNIQUES
   ═══════════════════════════════════════════════════ */

function PageLivrables() {
  const [groupBy, setGroupBy] = useState("phase");

  const grouped = useMemo(() => {
    if (groupBy === "phase") {
      const g = {};
      LIVRABLES.forEach(l => { if (!g[l.phase]) g[l.phase] = []; g[l.phase].push(l); });
      return Object.entries(g);
    }
    if (groupBy === "discipline") {
      const g = {};
      LIVRABLES.forEach(l => { if (!g[l.disc]) g[l.disc] = []; g[l.disc].push(l); });
      return Object.entries(g);
    }
    const g = {};
    LIVRABLES.forEach(l => { if (!g[l.pj]) g[l.pj] = []; g[l.pj].push(l); });
    return Object.entries(g);
  }, [groupBy]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontSize: 10, color: C.moe, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>Production documentaire</div>
          <h2 style={{ fontSize: 20, fontWeight: 800, color: C.dk, margin: "2px 0 0" }}>Livrables Techniques</h2>
          <p style={{ fontSize: 11, color: C.g, margin: "2px 0 0" }}>{LIVRABLES.length} livrables · Centre de production MOE</p>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {["phase", "discipline", "projet"].map(g => (
            <button key={g} onClick={() => setGroupBy(g)} style={{
              padding: "4px 10px", borderRadius: 5, fontSize: 10, fontWeight: 600, cursor: "pointer",
              background: groupBy === g ? C.moe : C.bgL, color: groupBy === g ? "#fff" : C.g,
              border: groupBy === g ? "none" : "1px solid " + C.brd,
            }}>Par {g}</button>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Kpi icon={FileText} label="En production" value={String(LIVRABLES.filter(l => l.statut === "En production").length)} color={C.moe} />
        <Kpi icon={Eye} label="En revue" value={String(LIVRABLES.filter(l => l.statut === "En revue").length)} color={C.info} />
        <Kpi icon={CheckCircle2} label="Validés" value={String(LIVRABLES.filter(l => l.statut === "Validé").length)} color={C.ok} />
        <Kpi icon={X} label="Rejetés" value={String(LIVRABLES.filter(l => l.statut === "Rejeté").length)} color={C.err} />
      </div>

      {grouped.map(([key, items]) => (
        <Cd key={key}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
            {groupBy === "discipline" ? <DiscBadge code={key} /> : <Badge v="purple">{groupBy === "phase" ? key : PROJECTS.find(p => p.id === key)?.nom || key}</Badge>}
            <span style={{ fontSize: 10, color: C.g }}>{items.length} livrable{items.length > 1 ? "s" : ""}</span>
          </div>
          <Tbl compact cols={[
            { key: "id", label: "Réf.", render: r => <span style={{ fontFamily: "monospace", fontSize: 8, color: C.moe }}>{r.id}</span> },
            { key: "nom", label: "Livrable", render: r => <span style={{ fontWeight: 600, fontSize: 10 }}>{r.nom}</span> },
            { key: "pj", label: "Projet", render: r => <Badge v="dark" s="xs">{r.pj}</Badge> },
            { key: "disc", label: "Discipline", render: r => <DiscBadge code={r.disc} /> },
            { key: "type", label: "Type" },
            { key: "ver", label: "Ver.", render: r => <span style={{ fontFamily: "monospace", fontWeight: 700, color: C.moe }}>{r.ver}</span> },
            { key: "auteur", label: "Auteur" },
            { key: "date", label: "MAJ" },
            { key: "completude", label: "Compl.", render: r => <div style={{ display: "flex", alignItems: "center", gap: 4, minWidth: 50 }}><Pr value={r.completude} h={4} /><span style={{ fontSize: 8, fontWeight: 700 }}>{r.completude}%</span></div> },
            { key: "statut", label: "Statut", render: r => <SB s={r.statut} /> },
            { key: "obs", label: "Obs.", render: r => r.obs > 0 ? <Badge v="warning" s="xs">{r.obs}</Badge> : <span style={{ color: C.lG }}>—</span> },
            { key: "action", label: "Action", render: r => <span style={{ fontSize: 9, color: C.moe, fontWeight: 600 }}>{r.action}</span> },
          ]} data={items} />
        </Cd>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   PAGE 5 — INTERFACES & ARBITRAGES
   ═══════════════════════════════════════════════════ */

function PageInterfaces() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div>
        <div style={{ fontSize: 10, color: C.moe, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>Coordination technique</div>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: C.dk, margin: "2px 0 0" }}>Interfaces & Arbitrages</h2>
        <p style={{ fontSize: 11, color: C.g, margin: "2px 0 0" }}>Centre de coordination technique — {ARBITRAGES.length} sujets</p>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Kpi icon={Scale} label="Arbitrages ouverts" value={String(ARBITRAGES.filter(a => a.statut === "Ouvert").length)} color={C.warn} />
        <Kpi icon={GitMerge} label="Interfaces critiques" value={String(ARBITRAGES.filter(a => a.criticite === "Critique").length)} color={C.err} />
        <Kpi icon={CheckCircle2} label="Résolus" value={String(ARBITRAGES.filter(a => a.statut === "Résolu").length)} color={C.ok} />
        <Kpi icon={Clock} label="Échéance < 5j" value="3" color={C.warn} />
      </div>

      {ARBITRAGES.map(a => (
        <Cd key={a.id} accent={a.criticite === "Critique" ? C.err : a.criticite === "Majeur" ? C.warn : undefined} style={a.statut === "Résolu" ? { opacity: 0.6 } : {}}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontFamily: "monospace", fontSize: 9, color: C.moe, fontWeight: 600 }}>{a.id}</span>
              <Badge v="dark" s="xs">{a.pj}</Badge>
              <SB s={a.criticite} />
              <SB s={a.statut} />
            </div>
            <span style={{ fontSize: 9, color: C.g }}>Échéance: <b style={{ color: C.dk }}>{a.echeance}</b></span>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.dk, marginBottom: 4 }}>{a.sujet}</div>
          <div style={{ display: "flex", gap: 4, marginBottom: 8 }}>
            {a.lots.map(l => <Badge key={l} v="dark" s="xs">{l}</Badge>)}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <div style={{ padding: 8, borderRadius: 5, background: C.bgL, border: "1px solid " + C.brd }}>
              <div style={{ fontSize: 9, fontWeight: 600, color: C.g, marginBottom: 2 }}>Impact probable</div>
              <div style={{ fontSize: 10, color: C.dkG }}>{a.impact}</div>
            </div>
            <div style={{ padding: 8, borderRadius: 5, background: C.bgL, border: "1px solid " + C.brd }}>
              <div style={{ fontSize: 9, fontWeight: 600, color: C.g, marginBottom: 2 }}>Options</div>
              <div style={{ fontSize: 10, color: C.dkG }}>{a.options}</div>
            </div>
          </div>
          <div style={{ marginTop: 8, padding: 8, borderRadius: 5, background: C.moe + "06", border: "1px solid " + C.moe + "18" }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: C.moe, marginBottom: 2 }}>Recommandation MOE</div>
            <div style={{ fontSize: 10, color: C.dkG }}>{a.recoMoe}</div>
          </div>
          <div style={{ marginTop: 6, display: "flex", justifyContent: "space-between", fontSize: 9, color: C.g }}>
            <span>Décisionnaire: <b style={{ color: C.dk }}>{a.decisionnaire}</b></span>
          </div>
        </Cd>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   PAGE 6 — VISAS & COMMENTAIRES
   ═══════════════════════════════════════════════════ */

function PageVisas() {
  const [filtre, setFiltre] = useState("Tous");
  const filtered = filtre === "Tous" ? VISAS : VISAS.filter(v => v.statut === filtre);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div>
        <div style={{ fontSize: 10, color: C.moe, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>Relecture & Observations</div>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: C.dk, margin: "2px 0 0" }}>Visas & Commentaires</h2>
        <p style={{ fontSize: 11, color: C.g, margin: "2px 0 0" }}>Centre de traitement des observations AMOA</p>
      </div>

      <div style={{ display: "flex", gap: 4 }}>
        {["Tous", "À corriger", "À lire", "Validé"].map(f => (
          <button key={f} onClick={() => setFiltre(f)} style={{
            padding: "4px 10px", borderRadius: 5, fontSize: 10, fontWeight: 600, cursor: "pointer",
            background: filtre === f ? C.moe : C.bgL, color: filtre === f ? "#fff" : C.g,
            border: filtre === f ? "none" : "1px solid " + C.brd,
          }}>{f} ({VISAS.filter(v => f === "Tous" || v.statut === f).length})</button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Kpi icon={AlertTriangle} label="À corriger" value={String(VISAS.filter(v => v.statut === "À corriger").length)} color={C.err} />
        <Kpi icon={Eye} label="À lire" value={String(VISAS.filter(v => v.statut === "À lire").length)} color={C.warn} />
        <Kpi icon={CheckCircle2} label="Validés" value={String(VISAS.filter(v => v.statut === "Validé").length)} color={C.ok} />
      </div>

      {filtered.map(v => (
        <Cd key={v.id} accent={v.statut === "À corriger" ? C.err : v.statut === "À lire" ? C.warn : C.ok} style={v.statut === "Validé" ? { opacity: 0.65 } : {}}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontFamily: "monospace", fontSize: 9, color: C.moe, fontWeight: 600 }}>{v.id}</span>
              <Badge v="dark" s="xs">{v.pj}</Badge>
              <Badge v="purple" s="xs">{v.phase}</Badge>
              <SB s={v.statut} />
              {v.criticite !== "—" && <SB s={v.criticite} />}
            </div>
            <span style={{ fontSize: 9, color: C.g }}>{v.date}</span>
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.dk, marginBottom: 2 }}>{v.doc} <span style={{ fontFamily: "monospace", fontSize: 10, color: C.moe }}>{v.ver}</span></div>
          <div style={{ fontSize: 10, color: C.g, marginBottom: 6 }}>Par: {v.auteur}</div>
          <div style={{ padding: 8, borderRadius: 5, background: C.bgL, border: "1px solid " + C.brd, marginBottom: 6 }}>
            <div style={{ fontSize: 10, color: C.dkG, lineHeight: 1.5 }}>{v.commentaire}</div>
          </div>
          {v.action !== "—" && (
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <ArrowRight size={10} color={C.moe} />
              <span style={{ fontSize: 10, fontWeight: 600, color: C.moe }}>{v.action}</span>
            </div>
          )}
        </Cd>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   PAGE 7 — GED TECHNIQUE
   ═══════════════════════════════════════════════════ */

function PageGED() {
  const [vue, setVue] = useState("projet");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontSize: 10, color: C.moe, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>GED Technique</div>
          <h2 style={{ fontSize: 20, fontWeight: 800, color: C.dk, margin: "2px 0 0" }}>Gestion Documentaire</h2>
          <p style={{ fontSize: 11, color: C.g, margin: "2px 0 0" }}>{GED_DOCS.length} documents · Centre documentaire technique premium</p>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <Bt icon={Upload}>Téléverser</Bt>
          <Bt icon={Download} v="ghost">Exporter registre</Bt>
        </div>
      </div>

      <div style={{ display: "flex", gap: 4 }}>
        {["projet", "phase", "discipline", "statut"].map(v => (
          <button key={v} onClick={() => setVue(v)} style={{
            padding: "4px 10px", borderRadius: 5, fontSize: 10, fontWeight: 600, cursor: "pointer",
            background: vue === v ? C.moe : C.bgL, color: vue === v ? "#fff" : C.g,
            border: vue === v ? "none" : "1px solid " + C.brd,
          }}>Par {v}</button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Kpi icon={FolderOpen} label="Documents actifs" value={String(GED_DOCS.filter(d => d.actif).length)} color={C.moe} />
        <Kpi icon={Eye} label="En revue" value={String(GED_DOCS.filter(d => d.statut === "En revue").length)} color={C.info} />
        <Kpi icon={CheckCircle2} label="Validés" value={String(GED_DOCS.filter(d => d.statut === "Validé").length)} color={C.ok} />
        <Kpi icon={Archive} label="Obsolètes" value={String(GED_DOCS.filter(d => !d.actif).length)} color={C.g} />
      </div>

      <Tbl cols={[
        { key: "id", label: "Réf.", render: r => <span style={{ fontFamily: "monospace", fontSize: 8, color: C.moe }}>{r.id}</span> },
        { key: "nom", label: "Document", render: r => <div><span style={{ fontWeight: 600, fontSize: 10 }}>{r.nom}</span>{!r.actif && <Badge v="dark" s="xs" style={{ marginLeft: 4 }}>Obsolète</Badge>}</div> },
        { key: "cat", label: "Cat." },
        { key: "pj", label: "Projet", render: r => <Badge v="dark" s="xs">{r.pj}</Badge> },
        { key: "phase", label: "Phase", render: r => <Badge v="purple" s="xs">{r.phase}</Badge> },
        { key: "disc", label: "Discipline", render: r => <DiscBadge code={r.disc} /> },
        { key: "ver", label: "Ver.", render: r => <span style={{ fontFamily: "monospace", fontWeight: 700, color: C.moe }}>{r.ver}</span> },
        { key: "date", label: "Date" },
        { key: "auteur", label: "Auteur" },
        { key: "statut", label: "Statut", render: r => <SB s={r.statut} /> },
        { key: "transmission", label: "Transmission", render: r => <span style={{ fontSize: 9, color: r.transmission === "—" ? C.lG : C.ok }}>{r.transmission}</span> },
      ]} data={GED_DOCS} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   PAGE 8 — COORDINATION / MESSAGERIE
   ═══════════════════════════════════════════════════ */

function PageCoord() {
  const [selMsg, setSelMsg] = useState(0);
  const msg = COORD_MSGS[selMsg];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div>
        <div style={{ fontSize: 10, color: C.moe, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>Coordination technique</div>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: C.dk, margin: "2px 0 0" }}>Messagerie & Coordination</h2>
        <p style={{ fontSize: 11, color: C.g, margin: "2px 0 0" }}>Échanges métier avec AMOA, SPOC, MOEX, partenaires</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 0, border: "1px solid " + C.brd, borderRadius: 10, overflow: "hidden", minHeight: 420 }}>
        {/* LISTE */}
        <div style={{ borderRight: "1px solid " + C.brd, overflowY: "auto" }}>
          {COORD_MSGS.map((m, i) => {
            const roleColor = m.role === "AMOA" ? C.sec : m.role === "SPOC" ? C.pri : m.role === "MOEX" || m.role === "Client" ? C.info : C.g;
            return (
              <div key={i} onClick={() => setSelMsg(i)} style={{
                padding: "10px 12px", borderBottom: "1px solid " + C.brd, cursor: "pointer",
                background: i === selMsg ? C.moe + "06" : "transparent",
                borderLeft: i === selMsg ? "3px solid " + C.moe : "3px solid transparent",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <div style={{ width: 20, height: 20, borderRadius: "50%", background: roleColor + "14", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 700, color: roleColor }}>{m.from[0]}</div>
                    <span style={{ fontSize: 10, fontWeight: 600, color: C.dk }}>{m.from}</span>
                    <Badge v={m.role === "AMOA" ? "active" : m.role === "SPOC" ? "info" : "dark"} s="xs">{m.role}</Badge>
                  </div>
                  <span style={{ fontSize: 8, color: C.lG }}>{m.date.split(" ")[0]}</span>
                </div>
                <div style={{ fontSize: 10, fontWeight: 600, color: C.dkG, marginBottom: 1 }}>{m.sujet}</div>
                <div style={{ display: "flex", gap: 3 }}>
                  <Badge v={m.priorite === "Haute" ? "danger" : m.priorite === "Basse" ? "dark" : "default"} s="xs">{m.priorite}</Badge>
                  <Badge v="dark" s="xs">{m.type}</Badge>
                  <Badge v="dark" s="xs">{m.pj}</Badge>
                </div>
              </div>
            );
          })}
        </div>

        {/* DETAIL */}
        <div style={{ display: "flex", flexDirection: "column", background: C.bgL }}>
          <div style={{ padding: "12px 16px", borderBottom: "1px solid " + C.brd, background: C.w }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.dk }}>{msg.sujet}</div>
                <div style={{ fontSize: 10, color: C.g, marginTop: 2 }}>{msg.from} · {msg.role} · {msg.pj} · {msg.date}</div>
              </div>
              <div style={{ display: "flex", gap: 3 }}>
                <Badge v={msg.priorite === "Haute" ? "danger" : "default"}>{msg.priorite}</Badge>
                <Badge v="purple">{msg.type}</Badge>
              </div>
            </div>
            {msg.piece !== "—" && (
              <div style={{ marginTop: 6, padding: "4px 8px", borderRadius: 4, background: C.moe + "06", border: "1px solid " + C.moe + "15", display: "inline-flex", alignItems: "center", gap: 4 }}>
                <FileText size={10} color={C.moe} />
                <span style={{ fontSize: 9, fontWeight: 600, color: C.moe }}>Pièce liée: {msg.piece}</span>
              </div>
            )}
          </div>
          <div style={{ flex: 1, padding: 16, display: "flex", flexDirection: "column", justifyContent: "flex-start", gap: 8 }}>
            <div style={{ alignSelf: "flex-start", background: C.w, padding: "10px 14px", borderRadius: "4px 12px 12px 12px", fontSize: 11, color: C.dk, border: "1px solid " + C.brd, maxWidth: "80%", lineHeight: 1.5 }}>
              {msg.preview}
            </div>
            <div style={{ alignSelf: "flex-end", background: C.moe, padding: "10px 14px", borderRadius: "12px 4px 12px 12px", fontSize: 11, color: "#fff", maxWidth: "80%", lineHeight: 1.5 }}>
              Bien reçu. Je m'en occupe et reviens vers vous avant la fin de journée.
            </div>
          </div>
          <div style={{ padding: "10px 14px", borderTop: "1px solid " + C.brd, background: C.w, display: "flex", gap: 6 }}>
            <input placeholder="Répondre..." style={{ flex: 1, padding: "6px 10px", borderRadius: 6, border: "1px solid " + C.brd, fontSize: 10, outline: "none" }} />
            <Bt icon={Send}>Envoyer</Bt>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   PAGE 9 — KPI & ANALYTICS
   ═══════════════════════════════════════════════════ */

function PageKPI() {
  const metrics = [
    { label: "Taux livrables dans les délais", value: "72%", color: C.moe, bar: 72 },
    { label: "Taux validation 1er passage", value: "58%", color: C.warn, bar: 58 },
    { label: "Commentaires moy. / document", value: "1.8", color: C.info, bar: 36 },
    { label: "Délai moyen correction", value: "3.2j", color: C.moe, bar: 45 },
    { label: "Arbitrages techniques ouverts", value: "5", color: C.err, bar: 50 },
    { label: "Taux passage phase sans retour", value: "67%", color: C.ok, bar: 67 },
  ];

  const projCompar = [
    { nom: "Villa Éden", stab: "Stable", prod: 62, qual: 75, delai: 68 },
    { nom: "Résidence Kotto", stab: "En consolidation", prod: 28, qual: 80, delai: 90 },
    { nom: "Agencement Akwa", stab: "Stable", prod: 85, qual: 92, delai: 88 },
    { nom: "Immeuble Bastos", stab: "Sous tension", prod: 71, qual: 55, delai: 52 },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div>
        <div style={{ fontSize: 10, color: C.moe, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>Performance MOE</div>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: C.dk, margin: "2px 0 0" }}>KPI & Analytics</h2>
        <p style={{ fontSize: 11, color: C.g, margin: "2px 0 0" }}>Métriques de production, qualité et coordination technique</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
        {metrics.map((m, i) => (
          <Cd key={i}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 10, color: C.g }}>{m.label}</span>
              <span style={{ fontSize: 16, fontWeight: 800, color: m.color }}>{m.value}</span>
            </div>
            <Pr value={m.bar} h={5} color={m.color} />
          </Cd>
        ))}
      </div>

      <Cd>
        <ST icon={BarChart3}>Comparaison multi-projets</ST>
        <Tbl cols={[
          { key: "nom", label: "Projet", render: r => <span style={{ fontWeight: 700 }}>{r.nom}</span> },
          { key: "stab", label: "Stabilité", render: r => <SB s={r.stab} /> },
          { key: "prod", label: "Production", render: r => <div style={{ display: "flex", alignItems: "center", gap: 4, minWidth: 70 }}><Pr value={r.prod} h={5} /><span style={{ fontSize: 9, fontWeight: 700 }}>{r.prod}%</span></div> },
          { key: "qual", label: "Qualité doc.", render: r => <div style={{ display: "flex", alignItems: "center", gap: 4, minWidth: 70 }}><Pr value={r.qual} h={5} color={r.qual >= 70 ? C.ok : C.warn} /><span style={{ fontSize: 9, fontWeight: 700 }}>{r.qual}%</span></div> },
          { key: "delai", label: "Respect délais", render: r => <div style={{ display: "flex", alignItems: "center", gap: 4, minWidth: 70 }}><Pr value={r.delai} h={5} color={r.delai >= 70 ? C.ok : r.delai >= 50 ? C.warn : C.err} /><span style={{ fontSize: 9, fontWeight: 700 }}>{r.delai}%</span></div> },
        ]} data={projCompar} />
      </Cd>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Cd>
          <ST icon={Ruler}>Charge par discipline</ST>
          {DISCIPLINES.map(d => {
            const count = LIVRABLES.filter(l => l.disc === d.code).length;
            return (
              <div key={d.code} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 0", borderBottom: "1px solid " + C.brd }}>
                <DiscBadge code={d.code} />
                <div style={{ flex: 1 }}><Pr value={(count / LIVRABLES.length) * 100} h={4} color={d.color} /></div>
                <span style={{ fontSize: 10, fontWeight: 700, color: d.color }}>{count}</span>
              </div>
            );
          })}
        </Cd>

        <Cd>
          <ST icon={Calendar}>Répartition par phase</ST>
          {PHASES_CONC.map(ph => {
            const count = LIVRABLES.filter(l => l.phase === ph).length;
            return (
              <div key={ph} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 0", borderBottom: "1px solid " + C.brd }}>
                <Badge v="purple" s="xs">{ph}</Badge>
                <div style={{ flex: 1 }}><Pr value={(count / LIVRABLES.length) * 100} h={4} /></div>
                <span style={{ fontSize: 10, fontWeight: 700, color: C.moe }}>{count}</span>
              </div>
            );
          })}
        </Cd>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   PAGE 10 — IA KOMA MOE
   ═══════════════════════════════════════════════════ */

function PageIA() {
  const iaAlerts = [
    { type: "Alerte", icon: Clock, color: C.warn, text: "Plans RDC v2 en revue depuis 6 jours — commentaire structure non intégré (PRJ-001)" },
    { type: "Blocage", icon: AlertTriangle, color: C.err, text: "Le passage APD → PRO du projet PRJ-001 reste bloqué par la note fluides manquante et le synoptique CVC rejeté" },
    { type: "Conflit", icon: GitMerge, color: C.err, text: "Conflit potentiel entre détail façade et réservation structure au R+3 (PRJ-007) — non résolu, impacte DCE" },
    { type: "Versioning", icon: Copy, color: C.warn, text: "3 versions actives simultanées sur Plans structure PRJ-007 — risque de confusion de diffusion" },
    { type: "Transmission", icon: Send, color: C.ok, text: "Plans structure R+1→R+4 v3 validés — prêts pour transmission MOEX (PRJ-007)" },
    { type: "Phase", icon: ArrowRight, color: C.info, text: "PRJ-005 proche de clôture PRO — 2 livrables restants, aucun bloquant détecté" },
  ];

  const iaModules = [
    { t: "Synthèse technique du jour", d: "Résumé IA de l'état de production et des priorités", i: FileText },
    { t: "Résumé auto commentaires", d: "Agrégation des observations AMOA par projet", i: MessageSquare },
    { t: "Détection conflits documentaires", d: "Incohérences versions, doublons, obsolescence", i: AlertTriangle },
    { t: "Aide rédaction note de réponse", d: "Génération de réponses aux commentaires AMOA", i: Pen },
    { t: "Pièces manquantes passage phase", d: "Check-list auto pour conditions de sortie de phase", i: ClipboardList },
    { t: "Préparation revue de projet", d: "Dossier synthétique pour comité technique", i: Eye },
    { t: "Alerte dérive documentaire", d: "Détection retard production, surcharge discipline", i: TrendingDown },
    { t: "Aide structuration DCE", d: "Plan type + check-list DCE par nature de projet", i: FolderOpen },
    { t: "Suivi corrections", d: "Tracking des corrections demandées vs intégrées", i: RefreshCw },
    { t: "Synthèse avant transmission AMOA", d: "Rapport auto avant envoi officiel", i: Send },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div>
        <div style={{ fontSize: 10, color: C.moe, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>Intelligence artificielle</div>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: C.dk, margin: "2px 0 0" }}>IA KOMA — MOE</h2>
        <p style={{ fontSize: 11, color: C.g, margin: "2px 0 0" }}>Assistant de coordination technique et production documentaire</p>
      </div>

      {/* SYNTHÈSE IA */}
      <Cd style={{ background: C.moe + "05", border: "1px solid " + C.moe + "18" }} accent={C.moe}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
          <Brain size={16} color={C.moe} />
          <span style={{ fontSize: 13, fontWeight: 700, color: C.dk }}>Synthèse IA du jour</span>
          <Badge v="moe" s="xs">Mis à jour 17/04 08:30</Badge>
        </div>
        <div style={{ fontSize: 11, color: C.dkG, lineHeight: 1.7 }}>
          <b>4 projets actifs, 47 livrables suivis.</b> La charge est concentrée sur l'architecture (7 livrables) et la structure (4 livrables). Le projet le plus critique est <b>PRJ-007 (Immeuble Bastos)</b> avec 4 arbitrages ouverts et 3 interfaces critiques — le passage PRO→DCE prévu le 05/05 est à risque si le conflit réservations R+3 n'est pas résolu avant le 22/04. Côté <b>PRJ-001</b>, le synoptique CVC rejeté et les corrections plans RDC retardent le passage APD→PRO. Recommandation : prioriser la réponse aux commentaires AMOA sur PRJ-001 et l'arbitrage structure/CVC sur PRJ-007 dans la journée.
        </div>
      </Cd>

      {/* ALERTES IA */}
      <Cd>
        <ST icon={Zap}>Alertes & Détections IA</ST>
        {iaAlerts.map((a, i) => (
          <AlertRow key={i} icon={a.icon} text={a.text} color={a.color} tag={{ label: a.type, v: a.color === C.err ? "danger" : a.color === C.warn ? "warning" : a.color === C.ok ? "success" : "info" }} />
        ))}
      </Cd>

      {/* MODULES IA */}
      <Cd>
        <ST icon={Brain}>Modules IA disponibles</ST>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 8 }}>
          {iaModules.map((m, i) => (
            <div key={i} style={{ padding: 10, borderRadius: 7, border: "1px solid " + C.brd, background: C.bgL, cursor: "pointer" }}>
              <div style={{ width: 28, height: 28, borderRadius: 7, background: C.moe + "12", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 6 }}>
                <m.i size={13} color={C.moe} />
              </div>
              <div style={{ fontSize: 11, fontWeight: 700, color: C.dk }}>{m.t}</div>
              <div style={{ fontSize: 9, color: C.g, marginTop: 2 }}>{m.d}</div>
            </div>
          ))}
        </div>
      </Cd>

      {/* PROMPT IA */}
      <Cd style={{ background: C.moe + "03" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Brain size={14} color={C.moe} />
          <input placeholder="Posez une question à l'IA KOMA : ex. 'Quels livrables bloquent le passage PRO→DCE de Bastos ?'" style={{ flex: 1, padding: "8px 12px", borderRadius: 6, border: "1px solid " + C.moe + "30", fontSize: 11, outline: "none", background: C.w }} />
          <Bt icon={Send}>Analyser</Bt>
        </div>
      </Cd>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   SIDEBAR & TOPBAR — MOE SPECIFIC
   ═══════════════════════════════════════════════════ */

function MOESidebar({ nav, onNav, collapsed }) {
  return (
    <div style={{ width: collapsed ? 56 : 230, minHeight: "100vh", background: "#1a1225", color: "#fff", display: "flex", flexDirection: "column", transition: "width 0.2s", overflow: "hidden", flexShrink: 0 }}>
      <div style={{ padding: collapsed ? "16px 10px" : "16px 14px", display: "flex", alignItems: "center", gap: 8, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, " + C.moe + ", " + C.moeM + ")", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800, flexShrink: 0 }}>K</div>
        {!collapsed && (
          <div>
            <div style={{ fontSize: 12, fontWeight: 700 }}>KOMA Expertise</div>
            <div style={{ fontSize: 8, color: C.moeM, textTransform: "uppercase", letterSpacing: 1 }}>MOE · Conception</div>
          </div>
        )}
      </div>
      {!collapsed && (
        <div style={{ margin: "8px 10px 4px", padding: "5px 8px", borderRadius: 5, background: C.moe + "18", display: "flex", alignItems: "center", gap: 5 }}>
          <Ruler size={12} color={C.moeM} />
          <span style={{ fontSize: 10, fontWeight: 700, color: C.moeM }}>Portail MOE</span>
        </div>
      )}
      <div style={{ flex: 1, padding: "6px 5px", display: "flex", flexDirection: "column", gap: 1, overflowY: "auto" }}>
        {MOE_NAV.map(it => {
          const isAct = nav === it.k;
          return (
            <button key={it.k} onClick={() => onNav(it.k)} style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: collapsed ? "8px" : "7px 9px", borderRadius: 6, border: "none",
              cursor: "pointer", background: isAct ? C.moe + "20" : "transparent",
              color: isAct ? C.moeM : "rgba(255,255,255,0.4)",
              fontSize: 11, fontWeight: isAct ? 600 : 400, textAlign: "left", width: "100%",
            }}>
              <it.i size={14} style={{ flexShrink: 0 }} />
              {!collapsed && <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.l}</span>}
            </button>
          );
        })}
      </div>
      {!collapsed && (
        <div style={{ padding: "10px 12px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 26, height: 26, borderRadius: "50%", background: C.moe + "30", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: C.moeM }}>AN</div>
            <div>
              <div style={{ fontSize: 10, fontWeight: 600, color: "rgba(255,255,255,0.8)" }}>Arc. Njoya</div>
              <div style={{ fontSize: 8, color: "rgba(255,255,255,0.3)" }}>Coordinateur MOE</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MOETopBar({ onToggle }) {
  return (
    <div style={{ height: 48, padding: "0 18px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid " + C.brd, background: C.w, flexShrink: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <button onClick={onToggle} style={{ background: "none", border: "none", cursor: "pointer", color: C.g, display: "flex" }}><Menu size={16} /></button>
        <div style={{ display: "flex", alignItems: "center", gap: 4, background: C.bgL, borderRadius: 6, padding: "4px 10px", border: "1px solid " + C.brd, width: 260 }}>
          <Search size={12} color={C.lG} /><input placeholder="Rechercher livrable, projet, arbitrage..." style={{ border: "none", background: "transparent", outline: "none", fontSize: 11, color: C.dkG, width: "100%" }} />
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ padding: "3px 8px", borderRadius: 5, background: C.moeL, fontSize: 9, fontWeight: 700, color: C.moe }}>MOE · 4 projets</div>
        <div style={{ position: "relative" }}>
          <Bell size={15} color={C.g} style={{ cursor: "pointer" }} />
          <div style={{ position: "absolute", top: -2, right: -2, width: 7, height: 7, borderRadius: "50%", background: C.err, border: "1.5px solid #fff" }} />
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   ROOT COMPONENT
   ═══════════════════════════════════════════════════ */

export default function KomaMOEPortal() {
  const [nav, setNav] = useState("cockpit");
  const [collapsed, setCollapsed] = useState(false);

  const page = () => {
    switch (nav) {
      case "cockpit": return <PageCockpit />;
      case "projets": return <PageProjets />;
      case "phases": return <PagePhases />;
      case "livrables": return <PageLivrables />;
      case "interfaces": return <PageInterfaces />;
      case "visas": return <PageVisas />;
      case "ged": return <PageGED />;
      case "coord": return <PageCoord />;
      case "kpi": return <PageKPI />;
      case "ia": return <PageIA />;
      default: return <PageCockpit />;
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", width: "100%", fontFamily: "'DM Sans','Segoe UI',system-ui,sans-serif", background: C.bgL, overflow: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-thumb { background: #c4b5fd; border-radius: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        button:hover { opacity: 0.88; }
        table tr:hover { background: #F5F3FF06; }
      `}</style>
      <MOESidebar nav={nav} onNav={setNav} collapsed={collapsed} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <MOETopBar onToggle={() => setCollapsed(p => !p)} />
        <div style={{ flex: 1, overflow: "auto", padding: 20 }}>
          {page()}
        </div>
      </div>
    </div>
  );
}
