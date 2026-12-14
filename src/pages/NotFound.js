import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="conteneur">
      <div className="message-vide">
        <h1>Page introuvable</h1>
        <p>La page que vous cherchez n'existe pas.</p>
        <Link to="/" className="btn btn-principal">
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
