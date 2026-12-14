import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import PopupAjout from './components/PopupAjout';
import Accueil from './pages/Accueil';
import Catalogue from './pages/Catalogue';
import Produit from './pages/Produit';
import Panier from './pages/Panier';
import Commande from './pages/Commande';
import NotFound from './pages/NotFound';
import useCart from './hooks/useCart';
import { prixProduit } from './data/produits';

function App() {
  const panier = useCart();
  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [popup, setPopup] = useState(null);

  function ajouterAuPanier(produit, option, quantite) {
    panier.ajouter(produit.id, option, quantite);
    setPopup({
      nom: produit.nom,
      prix: prixProduit(produit, option),
      quantite: quantite,
    });
  }

  return (
    <div className="app">
      <Header nombre={panier.nombre} search={search} setSearch={setSearch} />
      <main className="contenu">
        <Routes>
          <Route
            path="/"
            element={
              <Accueil
                onAjouter={ajouterAuPanier}
                setSearch={setSearch}
                setSelectedCategories={setSelectedCategories}
              />
            }
          />
          <Route
            path="/catalogue"
            element={
              <Catalogue
                onAjouter={ajouterAuPanier}
                search={search}
                setSearch={setSearch}
                selectedCategories={selectedCategories}
                setSelectedCategories={setSelectedCategories}
              />
            }
          />
          <Route path="/produit/:id" element={<Produit onAjouter={ajouterAuPanier} />} />
          <Route path="/panier" element={<Panier panier={panier} />} />
          <Route path="/commande" element={<Commande panier={panier} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      {popup && <PopupAjout popup={popup} onFermer={() => setPopup(null)} />}
    </div>
  );
}

export default App;
