import { Link } from 'react-router-dom';
import QuantityStepper from './QuantityStepper';
import { formatPrix } from '../utils';

function LignePanier({ ligne, onSupprimer, onChangerQuantite }) {
  const { produit, option } = ligne;
  return (
    <div className="ligne">
      <Link to={'/produit/' + produit.id} className="zone-image zone-miniature">
        <img src={produit.image} alt={produit.nom} />
      </Link>
      <div className="ligne-infos">
        <h3>{produit.nom}</h3>
        <p className="texte-secondaire">
          En stock{option !== '' && ' · ' + option} ·{' '}
          <button className="btn-lien btn-lien-petit" onClick={onSupprimer}>
            Supprimer
          </button>
        </p>
      </div>
      <div className="ligne-quantite">
        <QuantityStepper valeur={ligne.quantite} onChange={onChangerQuantite} />
      </div>
      <p className="prix ligne-prix">{formatPrix(ligne.total)}</p>
    </div>
  );
}

export default LignePanier;