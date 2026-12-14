import { Link, useNavigate } from 'react-router-dom';

function Header(props) {
  const navigate = useNavigate();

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
        <Link to="/panier" className="lien-panier">
          Panier ({props.nombre})
        </Link>
      </div>
    </header>
  );
}

export default Header;