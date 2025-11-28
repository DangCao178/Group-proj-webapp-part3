import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { Link } from 'react-router-dom';

export default function ItemsList() {
  const [items, setItems] = useState([]);

  async function load() {
    try {
      const res = await api.get('/items');
      setItems(res.data);
    } catch (err) {
      alert('Cannot load items');
    }
  }

  useEffect(() => { load(); }, []);

  async function handleDelete(id) {
    if (!window.confirm('Delete?')) return;
    try {
      await api.delete(`/items/${id}`);
      load();
    } catch (err) {
      alert('Delete failed');
    }
  }

  return (
    <div>
      <h2>Items</h2>
      <Link to="/items/new">Create new</Link>
      <ul>
        {items.map(i => (
          <li key={i._id || i.id}>
            {i.name}
            {' '}
            <Link to={`/items/edit/${i._id || i.id}`}>Edit</Link>
            {' '}
            <button onClick={() => handleDelete(i._id || i.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
