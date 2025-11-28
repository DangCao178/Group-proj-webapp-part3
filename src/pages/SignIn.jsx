import React, { useState } from 'react';
import api, { setAuthToken } from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function SignIn() {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', form);
      const token = res.data.token;
      setAuthToken(token);
      navigate('/items');
    } catch (err) {
      alert('Login failed');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Sign In</h2>
      <input name="email" placeholder="Email" onChange={update} value={form.email} />
      <input name="password" type="password" placeholder="Password" onChange={update} value={form.password} />
      <button type="submit">Sign In</button>
    </form>
  );
}
