import { useCallback, useEffect, useState } from 'react';
import { api } from './api.js';
import Clients from './components/Clients.jsx';
import Produits from './components/Produits.jsx';
import Commandes from './components/Commandes.jsx';

const ONGLETS = [
  { id: 'clients', label: 'Clients' },
  { id: 'produits', label: 'Produits' },
  { id: 'commandes', label: 'Commandes' },
];

export default function App() {
  const [onglet, setOnglet] = useState('clients');
  const [apiOk, setApiOk] = useState(null); // null = vérification en cours

  // Badge « API : ok » : on interroge un endpoint léger du backend toutes les 10 s
  const verifierApi = useCallback(async () => {
    try {
      await api.getClients();
      setApiOk(true);
    } catch {
      setApiOk(false);
    }
  }, []);

  useEffect(() => {
    verifierApi();
    const t = setInterval(verifierApi, 10000);
    return () => clearInterval(t);
  }, [verifierApi]);

  return (
    <div className="app">
      <header className="header">
        <h1>ShopSmart</h1>
        <nav className="tabs">
          {ONGLETS.map((o) => (
            <button key={o.id} className={onglet === o.id ? 'tab active' : 'tab'} onClick={() => setOnglet(o.id)}>
              {o.label}
            </button>
          ))}
        </nav>
        <span
          className={`badge ${apiOk === null ? 'pending' : apiOk ? 'ok' : 'ko'}`}
          title={api.baseUrl}
          onClick={verifierApi}
        >
          API : {apiOk === null ? '…' : apiOk ? 'ok' : 'indisponible'}
        </span>
      </header>

      <main className="content">
        {onglet === 'clients' && <Clients />}
        {onglet === 'produits' && <Produits />}
        {onglet === 'commandes' && <Commandes />}
      </main>
    </div>
  );
}
