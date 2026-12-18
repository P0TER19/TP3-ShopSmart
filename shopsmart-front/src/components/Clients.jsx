import { useEffect, useState } from 'react';
import { api } from '../api.js';
import ErrorBox from './ErrorBox.jsx';

const VIDE = { nom: '', prenom: '', email: '', telephone: '' };

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState(VIDE);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState(null);
  const [info, setInfo] = useState('');

  const charger = () => api.getClients().then(setClients).catch(setError);
  useEffect(() => { charger(); }, []);

  const changer = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const soumettre = async (e) => {
    e.preventDefault();
    setError(null);
    // Aucune règle métier ici : le backend valide (400) et applique les règles (409)
    const dto = { ...form, telephone: form.telephone || null };
    try {
      if (editId) {
        await api.updateClient(editId, dto);
        setInfo('Client modifié.');
      } else {
        const c = await api.createClient(dto);
        setInfo(`Client n°${c.id} créé.`);
      }
      setForm(VIDE);
      setEditId(null);
      charger();
    } catch (err) {
      setError(err);
    }
  };

  const editer = (c) => {
    setEditId(c.id);
    setForm({ nom: c.nom, prenom: c.prenom, email: c.email, telephone: c.telephone ?? '' });
  };

  const supprimer = async (c) => {
    if (!confirm(`Supprimer ${c.prenom} ${c.nom} ?`)) return;
    setError(null);
    try {
      await api.deleteClient(c.id);
      setInfo('Client supprimé.');
      charger();
    } catch (err) {
      setError(err);
    }
  };

  return (
    <section>
      <h2>Clients</h2>
      <form className="card form" onSubmit={soumettre}>
        <h3>{editId ? `Modifier le client n°${editId}` : 'Nouveau client'}</h3>
        <div className="grid">
          <input name="nom" placeholder="Nom *" value={form.nom} onChange={changer} />
          <input name="prenom" placeholder="Prénom *" value={form.prenom} onChange={changer} />
          <input name="email" placeholder="Email *" value={form.email} onChange={changer} />
          <input name="telephone" placeholder="Téléphone" value={form.telephone} onChange={changer} />
        </div>
        <div className="actions">
          <button type="submit">{editId ? 'Enregistrer' : 'Ajouter'}</button>
          {editId && (
            <button type="button" className="secondary" onClick={() => { setEditId(null); setForm(VIDE); }}>
              Annuler
            </button>
          )}
        </div>
      </form>

      <ErrorBox error={error} onClose={() => setError(null)} />
      {info && !error && <div className="info">{info}</div>}

      <table>
        <thead>
          <tr><th>Id</th><th>Nom</th><th>Prénom</th><th>Email</th><th>Téléphone</th><th></th></tr>
        </thead>
        <tbody>
          {clients.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td><td>{c.nom}</td><td>{c.prenom}</td><td>{c.email}</td><td>{c.telephone ?? '—'}</td>
              <td className="row-actions">
                <button className="link" onClick={() => editer(c)}>modifier</button>
                <button className="link danger" onClick={() => supprimer(c)}>supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
