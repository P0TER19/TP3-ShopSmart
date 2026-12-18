import { useEffect, useState } from 'react';
import { api } from '../api.js';
import ErrorBox from './ErrorBox.jsx';

const VIDE = { reference: '', nom: '', description: '', prix: '', stock: '', categorie: '' };
const CATEGORIES = ['', 'Livre', 'Sport', 'Électronique', 'Maison'];

export default function Produits() {
  const [produits, setProduits] = useState([]);
  const [categorie, setCategorie] = useState('');
  const [form, setForm] = useState(VIDE);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState(null);
  const [info, setInfo] = useState('');

  const charger = () => api.getProduits(categorie).then(setProduits).catch(setError);
  useEffect(() => { charger(); }, [categorie]);

  const changer = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const soumettre = async (e) => {
    e.preventDefault();
    setError(null);
    const dto = {
      ...form,
      prix: form.prix === '' ? null : Number(form.prix),
      stock: form.stock === '' ? null : Number(form.stock),
      description: form.description || null,
      categorie: form.categorie || null,
    };
    try {
      if (editId) {
        await api.updateProduit(editId, dto);
        setInfo('Produit modifié.');
      } else {
        const p = await api.createProduit(dto);
        setInfo(`Produit n°${p.id} créé.`);
      }
      setForm(VIDE);
      setEditId(null);
      charger();
    } catch (err) {
      setError(err);
    }
  };

  const editer = (p) => {
    setEditId(p.id);
    setForm({
      reference: p.reference, nom: p.nom, description: p.description ?? '',
      prix: String(p.prix), stock: String(p.stock), categorie: p.categorie ?? '',
    });
  };

  const supprimer = async (p) => {
    if (!confirm(`Supprimer ${p.nom} ?`)) return;
    setError(null);
    try {
      await api.deleteProduit(p.id);
      setInfo('Produit supprimé.');
      charger();
    } catch (err) {
      setError(err);
    }
  };

  return (
    <section>
      <h2>Produits</h2>
      <form className="card form" onSubmit={soumettre}>
        <h3>{editId ? `Modifier le produit n°${editId}` : 'Nouveau produit'}</h3>
        <div className="grid">
          <input name="reference" placeholder="Référence *" value={form.reference} onChange={changer} />
          <input name="nom" placeholder="Nom *" value={form.nom} onChange={changer} />
          <input name="description" placeholder="Description" value={form.description} onChange={changer} />
          <input name="prix" type="number" step="0.01" placeholder="Prix *" value={form.prix} onChange={changer} />
          <input name="stock" type="number" placeholder="Stock *" value={form.stock} onChange={changer} />
          <input name="categorie" placeholder="Catégorie" value={form.categorie} onChange={changer} />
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

      <div className="filter">
        <label>
          Catégorie :{' '}
          <select value={categorie} onChange={(e) => setCategorie(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c || 'Toutes'}</option>
            ))}
          </select>
        </label>
      </div>

      <table>
        <thead>
          <tr><th>Id</th><th>Réf.</th><th>Nom</th><th>Catégorie</th><th className="num">Prix</th><th className="num">Stock</th><th></th></tr>
        </thead>
        <tbody>
          {produits.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td><td>{p.reference}</td>
              <td>{p.nom}<div className="muted">{p.description}</div></td>
              <td>{p.categorie ?? '—'}</td>
              <td className="num">{Number(p.prix).toFixed(2)} DT</td>
              <td className="num">{p.stock}</td>
              <td className="row-actions">
                <button className="link" onClick={() => editer(p)}>modifier</button>
                <button className="link danger" onClick={() => supprimer(p)}>supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
