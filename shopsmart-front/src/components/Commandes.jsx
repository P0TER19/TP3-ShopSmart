import { useEffect, useState } from 'react';
import { api } from '../api.js';
import ErrorBox from './ErrorBox.jsx';

// Les transitions autorisées sont décidées par le backend (StatutCommande.peutPasserA) :
// le frontend propose tous les statuts et affiche le 409 éventuel.
const STATUTS = ['EN_ATTENTE', 'VALIDEE', 'EXPEDIEE', 'LIVREE', 'ANNULEE'];

export default function Commandes() {
  const [commandes, setCommandes] = useState([]);
  const [clients, setClients] = useState([]);
  const [produits, setProduits] = useState([]);
  const [clientId, setClientId] = useState('');
  const [lignes, setLignes] = useState([{ produitId: '', quantite: 1 }]);
  const [error, setError] = useState(null);
  const [info, setInfo] = useState('');

  const charger = () =>
    Promise.all([api.getCommandes(), api.getClients(), api.getProduits()])
      .then(([cmd, cli, prod]) => {
        setCommandes(cmd);
        setClients(cli);
        setProduits(prod);
      })
      .catch(setError);

  useEffect(() => { charger(); }, []);

  const majLigne = (i, champ, valeur) =>
    setLignes(lignes.map((l, j) => (j === i ? { ...l, [champ]: valeur } : l)));

  const passerCommande = async (e) => {
    e.preventDefault();
    setError(null);
    const dto = {
      clientId: clientId ? Number(clientId) : null,
      lignes: lignes.map((l) => ({
        produitId: l.produitId ? Number(l.produitId) : null,
        quantite: l.quantite === '' ? null : Number(l.quantite),
      })),
    };
    try {
      const c = await api.createCommande(dto);
      setInfo(`Commande n°${c.id} créée — total ${Number(c.total).toFixed(2)} DT. Le stock a été décrémenté.`);
      setLignes([{ produitId: '', quantite: 1 }]);
      charger();
    } catch (err) {
      setError(err);
      charger(); // le stock n'a pas bougé (transaction annulée) : on le vérifie en rechargeant
    }
  };

  const changerStatut = async (c, statut) => {
    setError(null);
    try {
      await api.changerStatut(c.id, statut);
      setInfo(`Commande n°${c.id} : ${c.statut} → ${statut}`);
      charger();
    } catch (err) {
      setError(err);
    }
  };

  return (
    <section>
      <h2>Commandes</h2>
      <form className="card form" onSubmit={passerCommande}>
        <h3>Passer une commande</h3>
        <select value={clientId} onChange={(e) => setClientId(e.target.value)}>
          <option value="">— Choisir un client —</option>
          {clients.map((c) => (
            <option key={c.id} value={c.id}>{c.prenom} {c.nom} ({c.email})</option>
          ))}
        </select>

        {lignes.map((l, i) => (
          <div className="ligne" key={i}>
            <select value={l.produitId} onChange={(e) => majLigne(i, 'produitId', e.target.value)}>
              <option value="">— Produit —</option>
              {produits.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nom} — {Number(p.prix).toFixed(2)} DT (stock : {p.stock})
                </option>
              ))}
            </select>
            <input
              type="number" min="1" value={l.quantite}
              onChange={(e) => majLigne(i, 'quantite', e.target.value)}
            />
            {lignes.length > 1 && (
              <button type="button" className="link danger" onClick={() => setLignes(lignes.filter((_, j) => j !== i))}>
                retirer
              </button>
            )}
          </div>
        ))}

        <div className="actions">
          <button type="button" className="secondary" onClick={() => setLignes([...lignes, { produitId: '', quantite: 1 }])}>
            + Ligne
          </button>
          <button type="submit">Commander</button>
        </div>
      </form>

      <ErrorBox error={error} onClose={() => setError(null)} />
      {info && !error && <div className="info">{info}</div>}

      <table>
        <thead>
          <tr><th>N°</th><th>Date</th><th>Client</th><th>Lignes</th><th className="num">Total</th><th>Statut</th></tr>
        </thead>
        <tbody>
          {commandes.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{new Date(c.dateCommande).toLocaleString('fr-FR')}</td>
              <td>{c.clientNom}</td>
              <td>
                {c.lignes.map((l) => (
                  <div key={l.produitId}>
                    {l.quantite} × {l.produitNom} <span className="muted">({Number(l.prixUnitaire).toFixed(2)} DT)</span>
                  </div>
                ))}
              </td>
              <td className="num">{Number(c.total).toFixed(2)} DT</td>
              <td>
                <select
                  className={`statut s-${c.statut}`}
                  value={c.statut}
                  onChange={(e) => changerStatut(c, e.target.value)}
                >
                  {STATUTS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
