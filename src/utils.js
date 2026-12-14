// fonctions utilitaires

// 5499 -> "5 499 DH" (\u00A0 en place d'un espace normal pour éviter les retours à la ligne)
export function formatPrix(montant) {
  const texte = '' + montant;
  let resultat = '';
  for (let i = 0; i < texte.length; i++) {
    if (i > 0 && (texte.length - i) % 3 === 0) {
      resultat += '\u00A0';
    }
    resultat += texte[i];
  }
  return resultat + '\u00A0DH';
}

// retourne true si le produit a doit passer avant le produit b
function passeAvant(a, b, critere) {
  if (critere === 'prix-croissant') {
    return a.prix < b.prix;
  }
  if (critere === 'prix-decroissant') {
    return a.prix > b.prix;
  }
  if (critere === 'nom') {
    return a.nom < b.nom;
  }
  return a.ventes > b.ventes;
}

// tri avec deux boucles for sur une copie du tableau (on ne modifie pas l'original)
export function trierProduits(liste, critere) {
  const copie = liste.slice();
  for (let i = 0; i < copie.length; i++) {
    for (let j = i + 1; j < copie.length; j++) {
      if (passeAvant(copie[j], copie[i], critere)) {
        const temp = copie[i];
        copie[i] = copie[j];
        copie[j] = temp;
      }
    }
  }
  return copie;
}

// ne garde que les chiffres d'un texte "06 12 34 56 78" -> "0612345678"
export function garderChiffres(texte) {
  let chiffres = '';
  const zero_neuf = '0123456789';
  for (let i = 0; i < texte.length; i++) {
    if (zero_neuf.includes(texte[i])) {
      chiffres += texte[i];
    }
  }
  return chiffres;
}
