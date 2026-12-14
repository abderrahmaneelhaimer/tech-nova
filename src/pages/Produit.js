import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import StockBadge from '../components/StockBadge';
import QuantityStepper from '../components/QuantityStepper';
import { trouverProduit, optionParDefaut, prixProduit } from '../data/produits';
import { formatPrix } from '../utils';

function Produit(props) {
  const { id } = useParams();
  const [option, setOption] = useState('');
  const [quantite, setQuantite] = useState(1);

  // quand on change de produit, on remet les choix à zéro
  useEffect(() => {
    setOption('');
    setQuantite(1);
  }, [id]);

  const produit = trouverProduit(Number(id));

  if (produit === null) {
    return (
      <div className="conteneur">
        <div className="message-vide">
          <h1>Produit introuvable</h1>
          <p>Ce produit n'existe pas ou n'est plus proposé.</p>
          <Link to="/catalogue" className="btn btn-principal">
            Retour au catalogue
          </Link>
        </div>
      </div>
    );
  }

  const optionChoisie = option !== '' ? option : optionParDefaut(produit);
  const prix = prixProduit(produit, optionChoisie);

  return (
    <div className="conteneur">
      <p className="fil-ariane texte-secondaire">
        <Link to="/">Accueil</Link> / <Link to="/catalogue">{produit.categorie}</Link> /{' '}
        {produit.nom}
      </p>

      <div className="produit">
        <div className="zone-image zone-produit">
          <img src={produit.image} alt={produit.nom} />
        </div>

        <div className="produit-infos">
          <StockBadge stock={produit.stock} />
          <h1>{produit.nom}</h1>
          <p className="texte-secondaire">
            ★★★★★ {produit.note} ({produit.avis} avis)
          </p>
          <p className="prix prix-fiche">{formatPrix(prix)}</p>

          {produit.options.length > 0 && (
            <div>
              <p className="libelle">{produit.libelleOption}</p>
              <div className="options">
                {produit.options.map((choix) => (
                  <button
                    key={choix.label}
                    type="button"
                    className={
                      choix.label === optionChoisie ? 'option option-active' : 'option'
                    }
                    onClick={() => setOption(choix.label)}
                  >
                    {choix.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="libelle">Quantité</p>
            <QuantityStepper valeur={quantite} onChange={setQuantite} />
          </div>

          <button
            className="btn btn-principal"
            disabled={!produit.stock}
            onClick={() => props.onAjouter(produit, optionChoisie, quantite)}
          >
            {produit.stock ? 'Ajouter au panier' : 'Rupture de stock'}
          </button>
        </div>
      </div>

      <h2 className="titre-section">Caractéristiques</h2>
      <div className="caracteristiques">
        {produit.caracteristiques.map((ligne) => (
          <div key={ligne.label} className="caracteristique">
            <span className="texte-secondaire">{ligne.label}</span>
            <span>{ligne.valeur}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Produit;
