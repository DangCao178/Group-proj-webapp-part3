import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { useNavigate, useParams } from 'react-router-dom';

export default function ItemEdit() {
  const { id } = useParams();
  const [name, setName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      const res = await api.get(`/items/${id}`);
      setName(res.data.name);
    }
    load();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await api.put(`/items/${id}`, { name });
      navigate('/items');
    } catch (err) {
      alert('Update failed');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Edit Item</h2>
      <input value={name} onChange={e => setName(e.target.value)} />
      <button type="submit">Save</button>
    </form>
  );
}
