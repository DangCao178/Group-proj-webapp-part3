import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Home from './pages/Home';
import SignUp from './pages/SignUp';
import SignIn from './pages/SignIn';
import Profile from './pages/Profile';
import ItemsList from './pages/ItemsList';
import ItemCreate from './pages/ItemCreate';
import ItemEdit from './pages/ItemEdit';

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/items" element={<ItemsList />} />
        <Route path="/items/new" element={<ItemCreate />} />
        <Route path="/items/edit/:id" element={<ItemEdit />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
