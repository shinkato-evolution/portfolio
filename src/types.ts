export interface Projet {
  id: string;
  titre: string;
  type: string;
  pitch: string;
  emblème: { nom: string; phrase: string };
  geste: string;
  video: string;
  fiche: { idee: string; ma_part: string; outils: string[] };
  statut: string;
  format: 'vertical' | 'paysage'; // forme de l'aperçu vidéo au-dessus du portail
  a_quoi: string;
  pour_qui: string;
  lien?: { url: string; texte: string }; // bouton « Voir le site » / « Voir la chaîne » de la fiche
}

/** Un portail du parcours : un titre et un ou plusieurs projets, qu'on fait défiler avec des flèches. */
export interface Portail {
  titre: string;       // affiché au-dessus de l'aperçu (« Les sites internet »)
  decouverte: string;  // bandeau « Nouvelle découverte » à la première visite
  projets: string[];   // identifiants, dans l'ordre d'affichage
}
