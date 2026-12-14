import { Link, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import StockBadge from '../components/StockBadge';
import { products, categories } from '../data/produits';
import { formatPrix, trierProduits } from '../utils';

function Accueil(props) {
  const navigate = useNavigate();
  const vedette = products[0];
  const meilleuresVentes = trierProduits(products, 'popularite').slice(0, 4);

  function choisirCategorie(nom) {
    props.setSearch('');
    props.setSelectedCategories([nom]);
    navigate('/catalogue');
  }

  return (
    <div className="conteneur">
      <div className="categories">
        {categories.map((nom) => (
          <button key={nom} className="categorie" onClick={() => choisirCategorie(nom)}>
            {nom}
          </button>
        ))}
      </div>

      <section className="banniere">
        <div className="banniere-texte">
          <StockBadge stock={vedette.stock} />
          <h1>{vedette.nom}</h1>
          <p className="texte-secondaire">{vedette.accroche}</p>
          <p className="prix prix-grand">{formatPrix(vedette.prix)}</p>
          <p className="texte-secondaire">Livraison gratuite</p>
          <div className="groupe-boutons">
            <Link to={'/produit/' + vedette.id} className="btn btn-principal">
              Voir le produit
            </Link>
            <Link to="/catalogue" className="btn btn-secondaire">
              Voir le catalogue
            </Link>
          </div>
        </div>
        <div className="zone-image zone-banniere">
          <img src={vedette.image} alt={vedette.nom} />
        </div>
      </section>

      <h2 className="titre-section">Meilleures ventes</h2>
      <div className="grille-produits grille-4">
        {meilleuresVentes.map((produit) => (
          <ProductCard key={produit.id} produit={produit} onAjouter={props.onAjouter} />
        ))}
      </div>
    </div>
  );
}

export default Accueil;
