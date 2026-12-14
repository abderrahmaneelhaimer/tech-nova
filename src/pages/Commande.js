import { useState } from 'react';
import { Link } from 'react-router-dom';
import Champ from '../components/Champ';
import { FRAIS_LIVRAISON } from '../data/produits';
import { formatPrix, garderChiffres } from '../utils';

function validateForm(data) {
  const tempErrors = {};

  if (data.prenom.trim() === '') {
    tempErrors.prenom = 'Le prénom est obligatoire.';
  }
  if (data.nom.trim() === '') {
    tempErrors.nom = 'Le nom est obligatoire.';
  }

  const chiffresTel = garderChiffres(data.telephone);
  if (data.telephone.trim() === '') {
    tempErrors.telephone = 'Le téléphone est obligatoire.';
  } else if (chiffresTel.length !== 10 || chiffresTel[0] !== '0') {
    tempErrors.telephone = 'Entrez 10 chiffres commençant par 0 (ex. 06 00 00 00 00).';
  }

  if (data.adresse.trim() === '') {
    tempErrors.adresse = "L'adresse est obligatoire.";
  }
  if (data.ville.trim() === '') {
    tempErrors.ville = 'La ville est obligatoire.';
  }

  if (data.codePostal.trim() === '') {
    tempErrors.codePostal = 'Le code postal est obligatoire.';
  } else if (garderChiffres(data.codePostal).length !== 5 || data.codePostal.length !== 5) {
    tempErrors.codePostal = 'Le code postal doit contenir 5 chiffres.';
  }

  return tempErrors;
}

function Commande(props) {
  const panier = props.panier;
  const [formData, setFormData] = useState({
    prenom: '',
    nom: '',
    telephone: '',
    adresse: '',
    ville: '',
    codePostal: '',
  });
  const [errors, setErrors] = useState({});
  const [paiement, setPaiement] = useState('livraison');
  const [commande, setCommande] = useState(null);

  const total = panier.sousTotal + FRAIS_LIVRAISON;

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationResults = validateForm(formData);
    setErrors(validationResults);

    if (Object.keys(validationResults).length === 0) {
      setCommande({
        numero: 'TN-' + (new Date().getTime() % 1000000),
        total: total,
        prenom: formData.prenom,
        ville: formData.ville,
        paiement: paiement,
      });
      panier.vider();
    }
  }

  // écran de confirmation
  if (commande !== null) {
    return (
      <div className="conteneur">
        <h1>Finaliser la commande</h1>
        <p className="texte-secondaire">
          1. Livraison · 2. Paiement · <strong>3. Confirmation</strong>
        </p>
        <div className="confirmation">
          <h2 className="popup-titre">✓ Commande confirmée</h2>
          <p>
            Merci {commande.prenom}, votre commande {commande.numero} est enregistrée.
          </p>
          <p className="texte-secondaire">
            Total : {formatPrix(commande.total)} ·{' '}
            {commande.paiement === 'livraison'
              ? 'paiement à la livraison'
              : 'carte bancaire (simulation)'}
            . Livraison à {commande.ville}.
          </p>
          <Link to="/" className="btn btn-principal">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  // panier vide -> rien à commander
  if (panier.lignes.length === 0) {
    return (
      <div className="conteneur">
        <h1>Finaliser la commande</h1>
        <div className="message-vide">
          <p>Votre panier est vide, il n'y a rien à commander.</p>
          <Link to="/catalogue" className="btn btn-principal">
            Voir le catalogue
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="conteneur">
      <h1>Finaliser la commande</h1>
      <p className="texte-secondaire">1. Livraison · 2. Paiement · 3. Confirmation</p>

      <form className="commande" onSubmit={handleSubmit} noValidate>
        <div className="formulaire">
          <h3>Adresse de livraison</h3>
          <div className="grille-champs">
            <Champ
              label="Prénom"
              name="prenom"
              placeholder="Votre prénom"
              value={formData.prenom}
              error={errors.prenom}
              onChange={handleChange}
            />
            <Champ
              label="Nom"
              name="nom"
              placeholder="Votre nom"
              value={formData.nom}
              error={errors.nom}
              onChange={handleChange}
            />
            <Champ
              complet={true}
              label="Téléphone"
              name="telephone"
              placeholder="06 00 00 00 00"
              value={formData.telephone}
              error={errors.telephone}
              onChange={handleChange}
            />
            <Champ
              complet={true}
              label="Adresse"
              name="adresse"
              placeholder="Numéro et rue"
              value={formData.adresse}
              error={errors.adresse}
              onChange={handleChange}
            />
            <Champ
              label="Ville"
              name="ville"
              placeholder="Laâyoune"
              value={formData.ville}
              error={errors.ville}
              onChange={handleChange}
            />
            <Champ
              label="Code postal"
              name="codePostal"
              placeholder="70000"
              value={formData.codePostal}
              error={errors.codePostal}
              onChange={handleChange}
            />
          </div>

          <h3 className="titre-paiement">Paiement</h3>
          <div className="options">
            <button
              type="button"
              className={paiement === 'livraison' ? 'option option-active' : 'option'}
              onClick={() => setPaiement('livraison')}
            >
              {paiement === 'livraison' ? '●' : '○'} Paiement à la livraison
            </button>
            <button
              type="button"
              className={paiement === 'carte' ? 'option option-active' : 'option'}
              onClick={() => setPaiement('carte')}
            >
              {paiement === 'carte' ? '●' : '○'} Carte bancaire (simulation)
            </button>
          </div>
          {paiement === 'carte' && (
            <p className="texte-secondaire note-paiement">
              Simulation : aucun paiement réel n'est effectué.
            </p>
          )}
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
          <button type="submit" className="btn btn-principal btn-bloc">
            Confirmer la commande
          </button>
        </aside>
      </form>
    </div>
  );
}

export default Commande;
