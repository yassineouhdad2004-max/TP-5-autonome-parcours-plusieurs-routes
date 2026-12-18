
export type Activite = {
  id: string;
  titre: string;
  capacite: number;
  inscrits: number;
  placesRestantes: number;
  categorie: string;
};

export const activites: Activite[] = [
  {
    id: 'a1',
    titre: 'Atelier Expo',
    capacite: 12,
    inscrits: 9,
    placesRestantes: 3,
    categorie: 'atelier',
  },
  {
    id: 'a2',
    titre: 'Initiation Git',
    capacite: 18,
    inscrits: 18,
    placesRestantes: 0,
    categorie: 'atelier',
  },
  {
    id: 'a3',
    titre: 'Conférence IA',
    capacite: 60,
    inscrits: 45,
    placesRestantes: 15,
    categorie: 'conference',
  },
  {
    id: 'a4',
    titre: 'Visite laboratoire',
    capacite: 15,
    inscrits: 12,
    placesRestantes: 3,
    categorie: 'visite',
  },
  {
    id: 'a5',
    titre: 'UX mobile',
    capacite: 20,
    inscrits: 11,
    placesRestantes: 9,
    categorie: 'atelier',
  },
  {
    id: 'a6',
    titre: 'Forum stages',
    capacite: 80,
    inscrits: 70,
    placesRestantes: 10,
    categorie: 'forum',
  },
];
