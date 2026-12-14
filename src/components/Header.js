import { Link, useNavigate } from 'react-router-dom';
import panierVide from '../assets/panier-vide.png';
import panierPlein from '../assets/panier-plein.png';

function Header(props) {
  const navigate = useNavigate();
  const vide = !props.nombre || props.nombre === 0;

  function handleSubmit(event) {
    event.preventDefault();
    navigate('/catalogue');
  }

  return (
    <header className="entete">
      <div className="entete-contenu">
        <Link to="/" className="logo">
          Tech<span>Nova</span>
        </Link>
        <nav className="menu">
          <Link to="/">Accueil</Link>
          <Link to="/catalogue">Catalogue</Link>
        </nav>
        <form className="recherche" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Rechercher un produit"
            aria-label="Rechercher un produit"
            value={props.search}
            onChange={(event) => props.setSearch(event.target.value)}
          />
          <button type="submit" className="btn btn-principal btn-recherche">
            Rechercher
          </button>
        </form>
        <Link
          to="/panier"
          className="lien-panier"
          aria-label={vide ? 'Panier vide' : `Panier, ${props.nombre} article(s)`}
        >
          <img
            src={vide ? panierVide : panierPlein}
            alt=""
            className="icone-panier"
          />
          <span className={vide ? 'compteur-panier vide' : 'compteur-panier'}>
            {props.nombre || 0}
          </span>
        </Link>
      </div>
    </header>
  );
}

export default Header;