import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/produits';
import { trierProduits } from '../utils';

const PRIX_MAX = 20000;

function Catalogue(props) {
  const [prixMax, setPrixMax] = useState(PRIX_MAX);
  const [enStockSeulement, setEnStockSeulement] = useState(false);
  const [tri, setTri] = useState('popularite');
  const [filtresOuverts, setFiltresOuverts] = useState(false);

  function categorieChoisie(nom) {
    return props.selectedCategories.filter((c) => c === nom).length > 0;
  }

  function changerCategorie(nom) {
    if (categorieChoisie(nom)) {
      props.setSelectedCategories(props.selectedCategories.filter((c) => c !== nom));
    } else {
      props.setSelectedCategories(props.selectedCategories.concat([nom]));
    }
  }

  function reinitialiser() {
    props.setSelectedCategories([]);
    props.setSearch('');
    setPrixMax(PRIX_MAX);
    setEnStockSeulement(true);
    setTri('popularite');
  }

  const recherche = props.search.toLowerCase().trim();

  const resultats = products.filter((produit) => {
    if (props.selectedCategories.length > 0 && !categorieChoisie(produit.categorie)) {
      return false;
    }
    if (produit.prix > prixMax) {
      return false;
    }
    if (enStockSeulement && !produit.stock) {
      return false;
    }
    if (recherche !== '' && !produit.nom.toLowerCase().includes(recherche)) {
      return false;
    }
    return true;
  });

  const affiches = trierProduits(resultats, tri);

  return (
    <div className="conteneur">
      <h1>Catalogue</h1>

      <button
        className="btn btn-secondaire btn-filtres"
        onClick={() => setFiltresOuverts(!filtresOuverts)}
      >
        {filtresOuverts ? 'Masquer les filtres' : 'Filtres'}
      </button>

      <div className="catalogue">
        <aside className={filtresOuverts ? 'filtres filtres-ouverts' : 'filtres'}>
          <div className="groupe-filtre">
            <h3>Catégorie</h3>
            {categories.map((nom) => (
              <label key={nom} className="choix">
                <input
                  type="checkbox"
                  checked={categorieChoisie(nom)}
                  onChange={() => changerCategorie(nom)}
                />
                {nom}
              </label>
            ))}
          </div>

          <div className="groupe-filtre">
            <h3>Prix maximum</h3>
            <div className="curseur">
              <input
                type="range"
                min="0"
                max={PRIX_MAX}
                step="100"
                aria-label="Prix maximum"
                value={prixMax}
                onChange={(event) => setPrixMax(Number(event.target.value))}
              />
              <span>{prixMax} DH</span>
            </div>
          </div>

          <div className="groupe-filtre">
            <h3>Disponibilité</h3>
            <label className="choix">
              <input
                type="checkbox"
                checked={enStockSeulement}
                onChange={() => setEnStockSeulement(!enStockSeulement)}
              />
              En stock
            </label>
          </div>

          <button className="btn btn-secondaire" onClick={reinitialiser}>
            Réinitialiser
          </button>
        </aside>

        <section>
          <div className="barre-resultats">
            <p className="texte-secondaire">
              {affiches.length} produits sur {products.length}
            </p>
            <select
              className="tri"
              aria-label="Trier les produits"
              value={tri}
              onChange={(event) => setTri(event.target.value)}
            >
              <option value="popularite">Trier : popularité</option>
              <option value="prix-croissant">Trier : prix croissant</option>
              <option value="prix-decroissant">Trier : prix décroissant</option>
              <option value="nom">Trier : nom</option>
            </select>
          </div>

          {affiches.length === 0 ? (
            <div className="message-vide">
              <p>Aucun produit ne correspond à votre recherche.</p>
              <button className="btn btn-secondaire" onClick={reinitialiser}>
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <div className="grille-produits grille-3">
              {affiches.map((produit) => (
                <ProductCard key={produit.id} produit={produit} onAjouter={props.onAjouter} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Catalogue;
