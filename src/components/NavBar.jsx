import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { setAuthToken } from '../api/api';

export default function NavBar() {
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  function handleSignOut() {
    setAuthToken(null);
    navigate('/');
  }

  return (
    <nav>
      <Link to="/">Home</Link> |{' '}
      {token ? (
        <>
          <Link to="/items">My Items</Link> | <Link to="/profile">MyProfile</Link> |{' '}
          <button onClick={handleSignOut}>Sign Out</button>
        </>
      ) : (
        <>
          <Link to="/signup">SignUp</Link> | <Link to="/signin">SignIn</Link>
        </>
      )}
    </nav>
  );
}
