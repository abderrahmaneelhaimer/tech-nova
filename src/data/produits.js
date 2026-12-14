import laptop from '../assets/laptop.png';
import laptopHigh from '../assets/laptop-high.png';
import screen from '../assets/screen.png';
import keyboard from '../assets/keyboard.png';
import mouse from '../assets/mouse.png';
import headphones from '../assets/headphones.png';
import smartphone from '../assets/smartphone.png';
import watch from '../assets/watch.png';

export const categories = ['Ordinateurs', 'Téléphones', 'Audio', 'Accessoires'];

export const FRAIS_LIVRAISON = 0;

// stock: false -> l'état de Rupture
export const products = [
  {
    id: 1,
    nom: 'Nova Book 14',
    categorie: 'Ordinateurs',
    resume: '14 pouces, SSD 512 Go',
    accroche: '14 pouces · 16 Go · SSD 512 Go · 1,3 kg',
    prix: 5499,
    image: laptop,
    stock: true,
    ventes: 120,
    note: '4,6',
    avis: 128,
    libelleOption: 'Mémoire',
    options: [
      { label: '16 Go', supplement: 0 },
      { label: '32 Go', supplement: 1200 },
    ],
    caracteristiques: [
      { label: 'Écran', valeur: '14 pouces, Full HD+' },
      { label: 'Stockage', valeur: 'SSD 512 Go' },
      { label: 'Autonomie annoncée', valeur: '12 heures' },
      { label: 'Poids', valeur: '1,3 kg' },
    ],
  },
  {
    id: 2,
    nom: 'Nova Book Pro 16',
    categorie: 'Ordinateurs',
    resume: '16 pouces, SSD 1 To',
    accroche: '',
    prix: 12999,
    image: laptopHigh,
    stock: true,
    ventes: 50,
    note: '4,8',
    avis: 64,
    libelleOption: 'Mémoire',
    options: [
      { label: '32 Go', supplement: 0 },
      { label: '64 Go', supplement: 2000 },
    ],
    caracteristiques: [
      { label: 'Écran', valeur: '16 pouces, QHD+' },
      { label: 'Stockage', valeur: 'SSD 1 To' },
      { label: 'Autonomie annoncée', valeur: '10 heures' },
      { label: 'Poids', valeur: '1,8 kg' },
    ],
  },
  {
    id: 3,
    nom: 'View 27 Écran',
    categorie: 'Accessoires',
    resume: '27 pouces, QHD',
    accroche: '',
    prix: 2190,
    image: screen,
    stock: true,
    ventes: 60,
    note: '4,5',
    avis: 89,
    options: [],
    caracteristiques: [
      { label: 'Diagonale', valeur: '27 pouces' },
      { label: 'Résolution', valeur: 'QHD 2560 × 1440' },
      { label: 'Fréquence', valeur: '165 Hz' },
      { label: 'Connectique', valeur: 'HDMI, DisplayPort' },
    ],
  },
  {
    id: 4,
    nom: 'Key75 Clavier',
    categorie: 'Accessoires',
    resume: 'Mécanique, sans fil',
    accroche: '',
    prix: 649,
    image: keyboard,
    stock: false,
    ventes: 80,
    note: '4,4',
    avis: 52,
    options: [],
    caracteristiques: [
      { label: 'Type', valeur: 'Mécanique 75 %' },
      { label: 'Connexion', valeur: 'Sans fil 2,4 GHz' },
      { label: 'Rétroéclairage', valeur: 'RGB' },
      { label: 'Compatibilité', valeur: 'Windows, macOS' },
    ],
  },
  {
    id: 5,
    nom: 'Glide Souris',
    categorie: 'Accessoires',
    resume: 'Ergonomique, Bluetooth',
    accroche: '',
    prix: 249,
    image: mouse,
    stock: true,
    ventes: 70,
    note: '4,3',
    avis: 210,
    options: [],
    caracteristiques: [
      { label: 'Type', valeur: 'Ergonomique' },
      { label: 'Connexion', valeur: 'Bluetooth' },
      { label: 'Autonomie', valeur: '6 mois' },
      { label: 'Poids', valeur: '85 g' },
    ],
  },
  {
    id: 6,
    nom: 'Pulse Casque',
    categorie: 'Audio',
    resume: 'Réduction de bruit',
    accroche: '',
    prix: 899,
    image: headphones,
    stock: true,
    ventes: 100,
    note: '4,6',
    avis: 176,
    options: [],
    caracteristiques: [
      { label: 'Type', valeur: 'Casque circum-aural' },
      { label: 'Réduction de bruit', valeur: 'Active' },
      { label: 'Autonomie', valeur: '30 heures' },
      { label: 'Connexion', valeur: 'Bluetooth 5.3' },
    ],
  },
  {
    id: 7,
    nom: 'Atlas Phone X',
    categorie: 'Téléphones',
    resume: 'écran 6,5 pouces, 50 Mpx',
    accroche: '',
    prix: 4299,
    image: smartphone,
    stock: true,
    ventes: 110,
    note: '4,5',
    avis: 97,
    libelleOption: 'Stockage',
    options: [
      { label: '128 Go', supplement: 0 },
      { label: '256 Go', supplement: 400 },
      { label: '512 Go', supplement: 900 },
    ],
    caracteristiques: [
      { label: 'Écran', valeur: '6,5 pouces' },
      { label: 'Stockage', valeur: '128 à 512 Go' },
      { label: 'Batterie', valeur: '5 000 mAh' },
      { label: 'Appareil photo', valeur: '50 Mpx' },
    ],
  },
  {
    id: 8,
    nom: 'Orbit Montre S',
    categorie: 'Accessoires',
    resume: 'Autonomie 7 jours',
    accroche: '',
    prix: 1290,
    image: watch,
    stock: true,
    ventes: 90,
    note: '4,2',
    avis: 73,
    options: [],
    caracteristiques: [
      { label: 'Écran', valeur: '1,7 pouce tactile' },
      { label: 'Autonomie', valeur: '7 jours' },
      { label: 'Étanchéité', valeur: 'IP68' },
      { label: 'Compatibilité', valeur: 'Android et iOS' },
    ],
  },
];

export function trouverProduit(id) {
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      return products[i];
    }
  }
  return null;
}

// 1ere option (ou text vide si le produit n'en a pas)
export function optionParDefaut(produit) {
  if (produit.options.length > 0) {
    return produit.options[0].label;
  }
  return '';
}

// prix du produit selon l'option choisi
export function prixProduit(produit, option) {
  for (let i = 0; i < produit.options.length; i++) {
    if (produit.options[i].label === option) {
      return produit.prix + produit.options[i].supplement;
    }
  }
  return produit.prix;
}
