import React from 'react';
import ReactDOM from 'react-dom/client';
import reportWebVitals from './reportWebVitals';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';

import Home from './pages/Home';
import Game from './pages/Game';
import AvatarCustomize from './pages/AvatarCustomize';
import Stats from './pages/Stats';
import Adventure from './pages/Adventure';
import AdventureGame from './pages/AdventureGame';
import EndlessMode from './pages/EndlessMode';

import './App.css';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <HashRouter>
      <Routes>
          <Route index element={<Navigate to="home" />} />
          <Route path="home" element={<Home />} />
          <Route path="game" element={<Game />} />
          <Route path="avatarCustomize" element={<AvatarCustomize />} />
          <Route path="stats" element={<Stats />} />
          <Route path="adventure" element={<Adventure />} />
          <Route path="adventureGame" element={<AdventureGame />} />
          <Route path="endlessMode" element={<EndlessMode />} />
      </Routes>
    </HashRouter>
  </React.StrictMode>
);

reportWebVitals();
