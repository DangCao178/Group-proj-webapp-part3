import React, { useState } from 'react';
import api from '../api/api';

export default function SignUp() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await api.post('/users', form);
      alert('Registered. Now sign in.');
    } catch (err) {
      alert('Error registering');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Sign Up</h2>
      <input name="name" placeholder="Name" onChange={update} value={form.name} />
      <input name="email" placeholder="Email" onChange={update} value={form.email} />
      <input name="password" type="password" placeholder="Password" onChange={update} value={form.password} />
      <button type="submit">Register</button>
    </form>
  );
}
