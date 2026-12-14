import { Link } from 'react-router-dom';
import LignePanier from '../components/LignePanier'
import { FRAIS_LIVRAISON } from '../data/produits';
import { formatPrix } from '../utils';

function Panier(props) {
  const panier = props.panier;
  const total = panier.sousTotal + FRAIS_LIVRAISON;

  if (panier.lignes.length === 0) {
    return (
      <div className="conteneur">
        <h1>Votre panier</h1>
        <div className="message-vide">
          <p>Votre panier est vide.</p>
          <Link to="/catalogue" className="btn btn-principal">
            Voir le catalogue
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="conteneur">
      <h1>Votre panier</h1>

      <div className="panier">
        <div>
          {panier.lignes.map((ligne) => (
            <LignePanier
              key={ligne.id + '-' + ligne.option}
              ligne={ligne}
              onSupprimer={() => panier.supprimer(ligne.id, ligne.option)}
              onChangerQuantite={(v) => panier.changerQuantite(ligne.id, ligne.option, v)}
            />
          ))}
          <Link to="/catalogue" className="lien-retour">
            ← Continuer mes achats
          </Link>
        </div>

        <aside className="recap">
          <h3>Récapitulatif</h3>
          <div className="recap-ligne">
            <span className="texte-secondaire">Sous-total</span>
            <span>{formatPrix(panier.sousTotal)}</span>
          </div>
          <div className="recap-ligne">
            <span className="texte-secondaire">Livraison</span>
            <span>{FRAIS_LIVRAISON === 0 ? 'Gratuite' : formatPrix(FRAIS_LIVRAISON)}</span>
          </div>
          <div className="recap-ligne recap-total">
            <span>Total</span>
            <span>{formatPrix(total)}</span>
          </div>
          <Link to="/commande" className="btn btn-principal btn-bloc">
            Passer la commande
          </Link>
        </aside>
      </div>
    </div>
  );
}

export default Panier;
