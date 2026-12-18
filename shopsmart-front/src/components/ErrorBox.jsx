/** Affiche une erreur renvoyée par l'API (message + détails par champ pour les 400). */
export default function ErrorBox({ error, onClose }) {
  if (!error) return null;
  return (
    <div className="error">
      <strong>{error.status ? `Erreur ${error.status} : ` : ''}</strong>
      {error.message}
      {error.details?.length > 0 && (
        <ul>
          {error.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      )}
      {onClose && (
        <button className="link" onClick={onClose}>
          fermer
        </button>
      )}
    </div>
  );
}
