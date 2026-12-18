// Seul point de contact entre le frontend et le backend.
// L'URL vient du fichier .env (VITE_API_URL) : changer de serveur = changer une ligne de configuration.
const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080/api';

/** Erreur levée quand l'API répond avec un code HTTP d'erreur (format ErrorResponse du backend). */
export class ApiError extends Error {
  constructor(status, body) {
    super(body?.message || `Erreur HTTP ${status}`);
    this.status = status;
    this.details = body?.details ?? [];
  }
}

async function request(path, { method = 'GET', body } = {}) {
  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    // Backend arrêté, mauvaise URL ou requête bloquée par CORS
    throw new ApiError(0, { message: `API injoignable (${BASE_URL}). Le backend tourne-t-il ? CORS est-il configuré ?` });
  }
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(res.status, data);
  return data;
}

export const api = {
  baseUrl: BASE_URL,

  // ----- Clients -----
  getClients: () => request('/clients'),
  createClient: (dto) => request('/clients', { method: 'POST', body: dto }),
  updateClient: (id, dto) => request(`/clients/${id}`, { method: 'PUT', body: dto }),
  deleteClient: (id) => request(`/clients/${id}`, { method: 'DELETE' }),

  // ----- Produits -----
  getProduits: (categorie) =>
    request(categorie ? `/produits?categorie=${encodeURIComponent(categorie)}` : '/produits'),
  createProduit: (dto) => request('/produits', { method: 'POST', body: dto }),
  updateProduit: (id, dto) => request(`/produits/${id}`, { method: 'PUT', body: dto }),
  deleteProduit: (id) => request(`/produits/${id}`, { method: 'DELETE' }),

  // ----- Commandes -----
  getCommandes: () => request('/commandes'),
  createCommande: (dto) => request('/commandes', { method: 'POST', body: dto }),
  changerStatut: (id, statut) => request(`/commandes/${id}/statut`, { method: 'PATCH', body: { statut } }),
};
