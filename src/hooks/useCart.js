import { useState } from 'react';
import { trouverProduit, prixProduit } from '../data/produits';

const QUANTITE_MAX = 10;

function useCart() {
  // chaque article est { id, option, quantite }
  const [items, setItems] = useState([]);

  function memeArticle(item, id, option) {
    return item.id === id && item.option === option;
  }

  function ajouter(id, option, quantite) {
    const existe = items.filter((item) => memeArticle(item, id, option)).length > 0;
    if (existe) {
      setItems(
        items.map((item) => {
          if (memeArticle(item, id, option)) {
            let nouvelle = item.quantite + quantite;
            if (nouvelle > QUANTITE_MAX) {
              nouvelle = QUANTITE_MAX;
            }
            return { ...item, quantite: nouvelle };
          }
          return item;
        })
      );
    } else {
      setItems(items.concat([{ id: id, option: option, quantite: quantite }]));
    }
  }

  function changerQuantite(id, option, quantite) {
    if (quantite < 1 || quantite > QUANTITE_MAX) {
      return;
    }
    setItems(
      items.map((item) => {
        if (memeArticle(item, id, option)) {
          return { ...item, quantite: quantite };
        }
        return item;
      })
    );
  }

  function supprimer(id, option) {
    setItems(items.filter((item) => !memeArticle(item, id, option)));
  }

  function vider() {
    setItems([]);
  }

  // Lignes enrichies avec les données du produit
  const lignes = items.map((item) => {
    const produit = trouverProduit(item.id);
    const prixUnitaire = prixProduit(produit, item.option);
    return {
      id: item.id,
      option: item.option,
      quantite: item.quantite,
      produit: produit,
      prixUnitaire: prixUnitaire,
      total: prixUnitaire * item.quantite,
    };
  });

  const sousTotal = lignes.reduce((somme, ligne) => somme + ligne.total, 0);
  const nombre = items.reduce((somme, item) => somme + item.quantite, 0);

  return {
    lignes: lignes,
    sousTotal: sousTotal,
    nombre: nombre,
    ajouter: ajouter,
    changerQuantite: changerQuantite,
    supprimer: supprimer,
    vider: vider,
  };
}

export default useCart;
