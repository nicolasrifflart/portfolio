export type Categorie = 'tout' | 'illustrations' | 'vivace'

export const oeuvres: Record<number, { titre: string; categorie: Categorie; largeur: number; hauteur: number }> = {
  1: { titre: 'Titre 1', categorie: 'illustrations', largeur: 751, hauteur: 1511 },
  2: { titre: 'Titre 2', categorie: 'vivace', largeur: 751, hauteur: 923 },
  3: { titre: 'Titre 3', categorie: 'illustrations', largeur: 751, hauteur: 534 },
  4: { titre: 'Titre 4', categorie: 'illustrations', largeur: 750, hauteur: 810 },
  5: { titre: 'Titre 5', categorie: 'vivace', largeur: 1558, hauteur: 641 },
  6: { titre: 'Titre 6', categorie: 'illustrations', largeur: 896, hauteur: 655 },
  7: { titre: 'Titre 7', categorie: 'vivace', largeur: 598, hauteur: 655 },
  8: { titre: 'Titre 8', categorie: 'illustrations', largeur: 1578, hauteur: 577 },
  9: { titre: 'Retour en ville, 2026', categorie: 'vivace', largeur: 1578, hauteur: 486 },
  10: { titre: 'Titre 10', categorie: 'illustrations', largeur: 690, hauteur: 981 },
}

type Bloc =
  | { type: 'colonnes'; gauche: number[]; droite: number[] }
  | { type: 'pleine'; images: number[] }

export const blocs: Bloc[] = [
  { type: 'colonnes', gauche: [1, 3, 10], droite: [2, 4, 6, 7] },
  { type: 'pleine', images: [5] },
  { type: 'pleine', images: [8, 9] },
]
