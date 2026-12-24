import { useEffect, useState } from 'react';
import api from '../api.js';
import Report from '../Report.jsx';

export default function History() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');

  const [actionError, setActionError] = useState('');

  async function remove(id) {
    if (!window.confirm(id ? 'Delete this analysis?' : 'Delete your entire history?')) return;
    setActionError('');
    try {
      await api.delete(id ? `/history/${id}` : '/history');
      setItems((list) => (id ? list.filter((item) => item._id !== id) : []));
    } catch {
      setActionError('Unable to delete. Please try again.');
    }
  }

  useEffect(() => {
    api.get('/history')
      .then((res) => setItems(res.data))
      .catch(() => setError('Unable to load your history. Please check that the server is running.'));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!items) return <p>Loading...</p>;
  if (!items.length) return <p>No analyses yet. Upload a resume to get started.</p>;

  return (
    <>
      <button className="danger" onClick={() => remove()}>Delete all</button>
      {actionError && <p className="error" role="alert">{actionError}</p>}
      {items.map((item) => (
    <details key={item._id}>
      <summary>{item.fileName} : {item.score}/100 ({new Date(item.createdAt).toLocaleDateString('en-IN')})</summary>
      <button className="danger" onClick={() => remove(item._id)}>Delete</button>
      <Report data={item} />
    </details>
      ))}
    </>
  );
}
