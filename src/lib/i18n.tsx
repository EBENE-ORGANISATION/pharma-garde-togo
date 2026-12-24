import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "fr" | "en";

type Dict = Record<string, { fr: string; en: string }>;

export const translations: Dict = {
  app_name: { fr: "PharmaGarde", en: "PharmaGarde" },
  tagline: {
    fr: "Trouvez une pharmacie de garde au Togo",
    en: "Find an on-duty pharmacy in Togo",
  },
  select_zone: { fr: "Choisissez votre zone", en: "Choose your zone" },
  zone: { fr: "Zone", en: "Region" },
  quick_access: { fr: "Accès rapide", en: "Quick access" },
  on_duty: { fr: "Pharmacies de garde", en: "On-duty pharmacies" },
  mode_open_until: { fr: "Ouvertes jusqu'à", en: "Open until" },
  map: { fr: "Carte", en: "Map" },
  emergency_numbers: { fr: "Numéros d'urgence", en: "Emergency numbers" },
  medicines: { fr: "Médicaments", en: "Medicines" },
  about: { fr: "À propos", en: "About" },
  home: { fr: "Accueil", en: "Home" },
  call: { fr: "Appeler", en: "Call" },
  address: { fr: "Adresse", en: "Address" },
  nearest: { fr: "La plus proche", en: "Nearest" },
  search_medicine: { fr: "Rechercher un médicament (DCI)", en: "Search a medicine (INN)" },
  search_placeholder: { fr: "Ex. paracétamol", en: "e.g. paracetamol" },
  no_results: { fr: "Aucun résultat", en: "No results" },
  molecule: { fr: "Molécule", en: "Molecule" },
  form: { fr: "Forme", en: "Form" },
  dosage: { fr: "Dosage", en: "Dosage" },
  no_price_note: {
    fr: "Les prix ne sont pas affichés.",
    en: "Prices are not shown.",
  },
  disclaimer_title: { fr: "Avertissement", en: "Disclaimer" },
  disclaimer: {
    fr: "Informations fournies à titre indicatif, à partir de sources publiques, pouvant contenir des erreurs. Appelez la pharmacie pour confirmer avant de vous déplacer. L'appli ne remplace pas un avis médical. En cas d'urgence vitale, appelez les secours.",
    en: "Information provided for guidance only, from public sources, and may contain errors. Call the pharmacy to confirm before travelling. This app does not replace medical advice. In a life-threatening emergency, call the emergency services.",
  },
  pharmacies_in: { fr: "Pharmacies de garde —", en: "On-duty pharmacies —" },
  see_on_map: { fr: "Voir sur la carte", en: "See on map" },
  back: { fr: "Retour", en: "Back" },
  language: { fr: "Langue", en: "Language" },
  loading_map: { fr: "Chargement de la carte…", en: "Loading map…" },
  no_pharmacies: {
    fr: "Aucune pharmacie de garde disponible pour cette zone pour le moment.",
    en: "No on-duty pharmacy available for this region at the moment.",
  },
  nearest_pharmacy: { fr: "Pharmacie la plus proche", en: "Nearest pharmacy" },
  use_my_location: { fr: "Utiliser ma position", en: "Use my location" },
  locating: { fr: "Localisation…", en: "Locating…" },
  location_unavailable: {
    fr: "Position non disponible — activez la localisation pour voir la pharmacie la plus proche.",
    en: "Location unavailable — enable location to see the nearest pharmacy.",
  },
  as_the_crow_flies: {
    fr: "Distance à vol d'oiseau (approximative).",
    en: "Straight-line distance (approximate).",
  },
  your_position: { fr: "Votre position", en: "Your position" },
  pharmacies_open: { fr: "Pharmacies ouvertes", en: "Open pharmacies" },
  pharmacies_open_in: { fr: "Pharmacies ouvertes —", en: "Open pharmacies —" },
  nearest_open: { fr: "Pharmacie ouverte la plus proche", en: "Nearest open pharmacy" },
  position_unknown: { fr: "Position non renseignée", en: "Location not available" },
  admin_tab_gps: { fr: "GPS", en: "GPS" },
  geocodage_titre: { fr: "Géocodage des pharmacies", en: "Pharmacy geocoding" },
  geocodage_recherche: { fr: "Rechercher une pharmacie…", en: "Search a pharmacy…" },
  geocodage_sans_gps: { fr: "Pharmacies sans coordonnées GPS", en: "Pharmacies without GPS" },
  geocodage_choisir_zone: { fr: "Choisir une zone", en: "Choose a zone" },
  geocodage_cliquer_carte: {
    fr: "Cliquez sur la carte pour placer la pharmacie",
    en: "Click on the map to place the pharmacy",
  },
  geocodage_enregistrer: { fr: "Enregistrer les coordonnées", en: "Save coordinates" },
  geocodage_succes: { fr: "Coordonnées enregistrées.", en: "Coordinates saved." },
  geocodage_aucune: {
    fr: "Toutes les pharmacies ont des coordonnées GPS.",
    en: "All pharmacies have GPS coordinates.",
  },
  about_text: {
    fr: "PharmaGarde aide à localiser rapidement les pharmacies de garde au Togo, même avec une connexion limitée.",
    en: "PharmaGarde helps you quickly find on-duty pharmacies in Togo, even on a slow connection.",
  },
  offline_available: { fr: "Disponible hors-ligne · à jour", en: "Available offline · up to date" },
  garde_unknown: {
    fr: "Liste de garde non chargée. Connectez-vous à Internet pour l'afficher.",
    en: "On-duty list not loaded. Connect to the internet to see it.",
  },
  sans_garde_titre: { fr: "Pas de garde connue dans ce secteur", en: "No known on-duty list for this area" },
  sans_garde_texte: {
    fr: "Nous n'avons reçu aucune garde pour ces pharmacies. Elles peuvent être fermées : appelez avant de vous déplacer.",
    en: "We have received no on-duty list for these pharmacies. They may be closed: call before travelling.",
  },
  sans_garde_carte: {
    fr: "Pas de garde connue dans cette zone. Voir les pharmacies à appeler sur l'accueil.",
    en: "No known on-duty list for this zone. See the pharmacies to call on the home screen.",
  },
  offline_stale: { fr: "Hors-ligne · gardes à actualiser", en: "Offline · on-duty list out of date" },
  stale_title: { fr: "Gardes peut-être périmées", en: "On-duty list may be out of date" },
  stale_text: {
    fr: "Connectez-vous à Internet puis rouvrez cette page. Appelez toujours la pharmacie avant de vous déplacer.",
    en: "Connect to the internet and reopen this page. Always call the pharmacy before travelling.",
  },
  stale_week: { fr: "Liste de la semaine du", en: "List for the week of" },
  status_to_confirm: { fr: "À CONFIRMER", en: "TO CONFIRM" },
  change_zone: { fr: "Changer de zone", en: "Change zone" },
  tonight_on_duty: { fr: "Ce soir · pharmacies de garde", en: "Tonight · on-duty pharmacies" },
  today_open: { fr: "Maintenant · pharmacies ouvertes", en: "Now · open pharmacies" },
  status_on_duty: { fr: "DE GARDE", en: "ON DUTY" },
  status_open: { fr: "OUVERTE", en: "OPEN" },
  directions: { fr: "Itinéraire", en: "Directions" },
  other_on_duty: { fr: "Autres pharmacies de garde", en: "Other on-duty pharmacies" },
  other_open: { fr: "Autres pharmacies ouvertes", en: "Other open pharmacies" },
  see_all: { fr: "Voir tout", en: "See all" },
  emergency_quick: { fr: "Urgences", en: "Emergencies" },
  see_all_numbers: { fr: "Voir tous les numéros", en: "See all numbers" },
  search_pharmacy: { fr: "Rechercher une pharmacie…", en: "Search for a pharmacy…" },
  recenter: { fr: "Recentrer", en: "Recenter" },
  samu: { fr: "SAMU", en: "Ambulance" },
  police: { fr: "Police", en: "Police" },
  firemen: { fr: "Pompiers", en: "Fire dept." },
  gendarmerie: { fr: "Gendarmerie", en: "Gendarmerie" },
  open_until_short: { fr: "ouverte jusqu'à", en: "open until" },
  // Map
  my_location: { fr: "Ma position", en: "My location" },
  legend_on_duty: { fr: "De garde", en: "On duty" },
  legend_open: { fr: "Ouverte", en: "Open" },
  legend_you: { fr: "Vous", en: "You" },
  tap_marker_hint: {
    fr: "Touchez un marqueur pour les détails.",
    en: "Tap a marker for details.",
  },
  close: { fr: "Fermer", en: "Close" },
  // Medicines
  search_medicine_short: { fr: "Rechercher un médicament…", en: "Search a medicine…" },
  medicines_subtitle: {
    fr: "Annuaire par molécule (DCI), à titre indicatif.",
    en: "Directory by active ingredient (INN), for guidance only.",
  },
  loading: { fr: "Chargement…", en: "Loading…" },
  no_results_hint: {
    fr: "Essayez avec une autre orthographe ou la DCI (paracétamol, amoxicilline…).",
    en: "Try another spelling or the INN (paracetamol, amoxicillin…).",
  },
  type_to_search: {
    fr: "Tapez le nom d'un médicament pour lancer la recherche.",
    en: "Type a medicine name to start searching.",
  },
  // About
  about_intro: {
    fr: "PharmaGarde vous aide à trouver, à toute heure, la pharmacie de garde ou ouverte la plus proche au Togo. Pensée pour fonctionner même avec une connexion limitée.",
    en: "PharmaGarde helps you find, at any time, the nearest on-duty or open pharmacy in Togo. Built to work even with a slow connection.",
  },
  version: { fr: "Version", en: "Version" },
  sources_title: { fr: "Sources", en: "Sources" },
  sources_text: {
    fr: "Données issues de la Liste Nationale des Médicaments Essentiels (LNME) et de sources publiques. Pour signaler une erreur, contactez-nous.",
    en: "Data from the National Essential Medicines List (LNME) and public sources. To report an error, please contact us.",
  },
  language_choice: { fr: "Langue de l'application", en: "App language" },
  consent_text: {
    fr: "Acceptez-vous que PharmaGarde mesure son utilisation (nombre d'utilisateurs, appels, itinéraires), sans votre nom ni votre numéro, pour s'améliorer ? Rien n'est envoyé sans votre accord.",
    en: "Do you agree that PharmaGarde measures its use (number of users, calls, directions), without your name or number, to improve? Nothing is sent without your consent.",
  },
  consent_accept: { fr: "Accepter", en: "Accept" },
  consent_refuse: { fr: "Refuser", en: "Decline" },
  install_title: { fr: "Installer PharmaGarde", en: "Install PharmaGarde" },
  install_text: {
    fr: "Accès en un geste depuis votre écran d'accueil.",
    en: "One-tap access from your home screen.",
  },
  install_button: { fr: "Installer", en: "Install" },
  install_later: { fr: "Plus tard", en: "Later" },
  install_ios_steps: {
    fr: "Touchez Partager, puis « Sur l'écran d'accueil », puis « Ajouter ».",
    en: "Tap Share, then “Add to Home Screen”, then “Add”.",
  },
  google_play: { fr: "Disponible sur Google Play", en: "Available on Google Play" },
  install_ok: { fr: "J'ai compris", en: "Got it" },
  privacy_policy: { fr: "Politique de confidentialité", en: "Privacy policy" },
  terms: { fr: "Conditions d'utilisation", en: "Terms of use" },
  legal_info: { fr: "Informations légales", en: "Legal information" },
  stats_toggle: { fr: "Mesure d'audience", en: "Usage measurement" },
  anon_id_show: { fr: "Afficher mon identifiant", en: "Show my identifier" },
  anon_id_label: {
    fr: "Identifiant de cet appareil (à indiquer pour toute demande sur vos données) :",
    en: "This device's identifier (quote it in any request about your data):",
  },
  report_privacy: {
    fr: "Votre message et, si vous l'ajoutez, votre position sont transmis à l'équipe PharmaGarde. Une position retenue devient la position publique de la pharmacie.",
    en: "Your message and, if added, your location are sent to the PharmaGarde team. An accepted location becomes the pharmacy's public location.",
  },
  report_problem: { fr: "Signaler un problème", en: "Report a problem" },
  report_type_position: { fr: "La localisation est incorrecte", en: "The location is incorrect" },
  report_type_ferme: { fr: "La pharmacie a fermé ou déménagé", en: "The pharmacy has closed or moved" },
  report_type_autre: { fr: "Autre information incorrecte", en: "Other incorrect information" },
  report_use_location: { fr: "Je suis sur place — utiliser ma position", en: "I'm here — use my location" },
  report_location_loading: { fr: "Localisation en cours…", en: "Locating…" },
  report_location_captured: { fr: "Position enregistrée ✓", en: "Location captured ✓" },
  report_location_error: { fr: "Impossible d'obtenir votre position. Autorisez la localisation.", en: "Could not get your location. Please allow location access." },
  report_location_hint: { fr: "Utilisez ce bouton uniquement si vous êtes devant la pharmacie : si elle est validée, cette position sera affichée publiquement comme celle de la pharmacie.", en: "Only use this if you are standing at the pharmacy: if accepted, this location will be shown publicly as the pharmacy's location." },
  report_message_ph: { fr: "Détails (facultatif)", en: "Details (optional)" },
  report_send: { fr: "Envoyer", en: "Send" },
  report_thanks: { fr: "Merci ! Votre signalement a été envoyé. Il sera vérifié avant toute mise à jour.", en: "Thank you! Your report has been sent. It will be reviewed before any update." },
  report_error: { fr: "Échec de l'envoi. Veuillez réessayer.", en: "Sending failed. Please try again." },
  report_intro: { fr: "Une information incorrecte ? Aidez-nous à améliorer PharmaGarde pour tout le monde. Votre signalement sera vérifié avant toute mise à jour.", en: "Something incorrect? Help us improve PharmaGarde for everyone. Your report will be reviewed before any update." },
  report_hint: { fr: "Une erreur sur cette pharmacie ? Aidez-nous à l'améliorer.", en: "Something wrong with this pharmacy? Help us improve it." },
  back_to_my_location: { fr: "Revenir à ma position", en: "Back to my location" },
  tap_map_hint: { fr: "Touchez la carte pour choisir un lieu de recherche", en: "Tap the map to choose a search origin" },
  use_as_location: { fr: "Chercher les pharmacies proches de ce lieu", en: "Find pharmacies near this place" },
  searching: { fr: "Recherche du lieu…", en: "Finding place…" },
  place_not_found: { fr: "Lieu introuvable. Précise la ville (ex. : Kara, Lomé).", en: "Place not found. Add the city (e.g. Kara, Lomé)." },
};

export const ZONES = [
  { id: "grand-lome", fr: "Grand Lomé", en: "Greater Lomé" },
  { id: "maritime", fr: "Maritime", en: "Maritime" },
  { id: "plateaux", fr: "Plateaux", en: "Plateaux" },
  { id: "centrale", fr: "Centrale", en: "Centrale" },
  { id: "kara", fr: "Kara", en: "Kara" },
  { id: "savanes", fr: "Savanes", en: "Savanes" },
] as const;

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: keyof typeof translations) => string };
const LangContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");
  useEffect(() => {
    const stored = typeof window !== "undefined" ? (localStorage.getItem("pg_lang") as Lang | null) : null;
    if (stored === "fr" || stored === "en") setLangState(stored);
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("pg_lang", l);
  };
  const t = (k: keyof typeof translations) => translations[k][lang];
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang outside provider");
  return ctx;
}
