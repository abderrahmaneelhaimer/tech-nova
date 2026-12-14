import { Link } from 'react-router-dom';
import { formatPrix } from '../utils';
import { optionParDefaut } from '../data/produits';

function ProductCard(props) {
  const produit = props.produit;
  const lien = '/produit/' + produit.id;

  return (
    <div className="carte">
      <Link to={lien} className="zone-image">
        <img src={produit.image} alt={produit.nom} />
      </Link>
      <div className="carte-corps">
        <h3>
          <Link to={lien}>{produit.nom}</Link>
        </h3>
        <p className="texte-secondaire">{produit.resume}</p>
      </div>
      <p className="prix">{formatPrix(produit.prix)}</p>
      <button
        className="btn btn-principal btn-bloc"
        disabled={!produit.stock}
        onClick={() => props.onAjouter(produit, optionParDefaut(produit), 1)}
      >
        {produit.stock ? 'Ajouter au panier' : 'Rupture de stock'}
      </button>
    </div>
  );
}

export default ProductCard;
