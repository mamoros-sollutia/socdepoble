// src/AppRouter.jsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AppShell from './AppShell';

import SessionRulesPage from './pages/SessionRulesPage';

import Feed from './components/features/Feed';
import Marketplace from './components/features/Marketplace';
import Towns from './pages/community/Towns';
import MasterCalendar from './pages/community/MasterCalendar';
import Map from './pages/community/Map';
import CercaPage from './pages/features/CercaPage';
import ConnectarPage from './pages/features/ConnectarPage';
import ProfileView from './pages/community/ProfileView';
import ResourceDetail from './pages/features/ResourceDetail';
import MediaManager from './pages/features/MediaManager';
import ChatLayout from './components/layout/ChatLayout';
import ChatEmptyState from './components/features/ChatEmptyState';
import ChatDetail from './components/features/ChatDetail';

const AdminGuard = ({
  children
}) => <div className="p-4">Admin Guard {children}</div>;
const Moderacio = () => <div className="p-4">Moderació</div>;
const ConfigMas = () => <div className="p-4">Configuració del Mas</div>;
export default function AppRouter() {
  return <Routes>
      <Route path="/" element={<AppShell />}>
        {/* Seccions principals */}
        <Route index element={<Navigate to="/chats" replace />} />
        
        <Route path="mur" element={<Feed />} />
        <Route path="mur/:id" element={<ResourceDetail />} />
        <Route path="mercat" element={<Marketplace />} />
        <Route path="mercat/:id" element={<ResourceDetail />} />
        <Route path="connectar" element={<ConnectarPage />} />
        <Route path="cerca" element={<CercaPage />} />
        <Route path="perfil" element={<ProfileView />} />
        <Route path="perfil/:id" element={<ProfileView />} />
        <Route path="gent/:id" element={<ProfileView />} />
        <Route path="empresa/:id" element={<ProfileView />} />
        <Route path="ajuntament/:id" element={<ProfileView />} />
        <Route path="grup/:id" element={<ProfileView />} />
        <Route path="pobles" element={<Towns />} />
        <Route path="events" element={<MasterCalendar />} />
        <Route path="mapa" element={<Map />} />
        <Route path="multimedia" element={<MediaManager />} />
        
        <Route path="chats/*" element={<ChatLayout />}>
          <Route index element={<ChatEmptyState />} />
          <Route path=":id" element={<ChatDetail />} />
        </Route>
        <Route path="xat" element={<Navigate to="/chats" replace />} />
        <Route path="xat/:id" element={<ChatDetail />} />
        <Route path="genoma" element={<SessionRulesPage />} /> {/* Regles de la Iaia */}
        
        {/* Rutes protegides per rol */}
        <Route path="admin/*" element={<AdminGuard />}>
          <Route path="moderacio" element={<Moderacio />} />
          <Route path="config-mas" element={<ConfigMas />} />
        </Route>
      </Route>
    </Routes>;
}
