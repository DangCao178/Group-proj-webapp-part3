import React, { useState } from 'react';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function ItemCreate() {
  const [name, setName] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await api.post('/items', { name });
      navigate('/items');
    } catch (err) {
      alert('Create failed');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Item</h2>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" />
      <button type="submit">Create</button>
    </form>
  );
}
