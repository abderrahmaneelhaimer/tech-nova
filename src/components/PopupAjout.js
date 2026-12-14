import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatPrix } from '../utils';

function PopupAjout(props) {
  const navigate = useNavigate();
  const popup = props.popup;
  const onFermer = props.onFermer;

  useEffect(() => {
    function surTouche(event) {
      if (event.key === 'Escape') {
        onFermer();
      }
    }
    document.addEventListener('keydown', surTouche);
    return () => document.removeEventListener('keydown', surTouche);
  }, [onFermer]);

  function voirPanier() {
    onFermer();
    navigate('/panier');
  }

  return (
    <div className="fond-popup" onClick={onFermer}>
      <div
        className="popup"
        role="dialog"
        aria-modal="true"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 className="popup-titre">✓ Produit ajouté au panier</h2>
        <p className="texte-secondaire">
          {popup.nom} · {formatPrix(popup.prix)}
          {popup.quantite > 1 ? ' x ' + popup.quantite : ''}
        </p>
        <button className="btn btn-principal btn-bloc" onClick={voirPanier}>
          Voir le panier
        </button>
        <button className="btn-lien" onClick={onFermer}>
          Continuer mes achats
        </button>
      </div>
    </div>
  );
}

export default PopupAjout;