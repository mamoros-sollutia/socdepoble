import { useEffect, useRef } from 'react';
import { Routes, Route, Navigate, useParams } from 'react-router-dom';
import './index.css';
import { logger } from '../utils/logger';
import { useLowEndDevice } from '../hooks/useLowEndDevice';
import useTrellatPersist from '../hooks/useTrellatPersist';
import { useNavigationActions } from '../adapters/navigationHooks';

import AppLayout from './AppLayout';
import VisorNano from '../components/core/VisorNano';
import SEO from '../components/core/SEO';
import ErrorBoundary from '../components/core/ErrorBoundary';

import Feed from '../components/features/Feed';
import Marketplace from '../components/features/Marketplace';
import Pobles from '../pages/Pobles';
import Map from '../pages/community/Map';
import CercaPage from '../pages/features/CercaPage';
import ConnectarPage from '../pages/features/ConnectarPage';
import ProfileView from '../pages/community/ProfileView';
import ResourceDetail from '../pages/features/ResourceDetail';
import GlobalAssetAlbum from '../pages/features/GlobalAssetAlbum';
import Notes from '../pages/features/Notes';
import DesignSystem from '../pages/features/DesignSystem';
import Archive from '../pages/features/Archive';
import BuscadorAjudes from '../pages/features/BuscadorAjudes';
import Translations from '../pages/features/Translations';
import VisionView from '../pages/features/VisionView';
import HubView from '../pages/features/HubView';
import AlmaPage from '../pages/features/anima-del-mas/AlmaPage';
import MurPage from '../pages/MurPage';
import MasterCalendar from '../pages/community/MasterCalendar';
import UniversalPage from '../pages/public/UniversalPage';
import UniversalPageLegacy from '../pages/public/UniversalPage.legacy';
import ChatLayout from '../components/layout/ChatLayout';
import ChatEmptyState from '../components/features/ChatEmptyState';
import ChatDetail from '../components/features/ChatDetail';
import BackgroundWorkers from '../components/core/BackgroundWorkers';
import Register from '../pages/auth/Register';
import AgentDirectory from '../pages/community/AgentDirectory';
import OficiDocumentacio from '../pages/features/OficiDocumentacio';
import AccessibilitatUniversal from '../components/ui/AccessibilitatUniversal';
import AdminPanel from '../pages/admin/AdminPanel';
import SolatgeConsole from '../pages/admin/SolatgeConsole';
import MenuManagementView from '../pages/admin/MenuManagementView';
import CategoryManager from '../components/features/CategoryManager';
import Utilitats from '../pages/admin/Utilitats';
import IAIASandbox from '../pages/admin/IAIASandbox';
import ChatManager from '../pages/admin/ChatManager';
import ControlGeneral from '../pages/admin/ControlGeneral';
import Chrome145Report from '../pages/admin/Chrome145Report';
import DAFOPage from '../pages/admin/DAFOPage';
import ManualPage from '../pages/admin/ManualPage';
import { IAIA_ID } from '../constants';

import { SKILLS_HTML } from '../data/SkillsContent';
import { CONSTITUCIO_HTML } from '../data/ConstitucioContent';
import { HUMAN_PROJECT_HTML } from '../data/HumanProjectContent';

const EnConstruccio = () => (
  <div className="flex flex-col items-center justify-center min-h-full p-6 text-center">
    <div className="text-5xl mb-4" aria-hidden="true">🚧</div>
    <h2 className="text-2xl font-bold text-[#FF7300] mb-2 uppercase tracking-wide">En construcció</h2>
    <p className="text-[17px] text-gray-600 max-w-md mx-auto">Aquesta secció de la Masia Virtual encara s'està alçant pedra a pedra. Torna prompte!</p>
  </div>
);

const IAIAChatRedirect = () => <Navigate to={`/chats/${IAIA_ID}`} replace />;
const ToolRecipeRedirect = () => <Navigate to="/cerca?q=recepta" replace />;
const ToolDictionaryRedirect = () => <Navigate to="/cerca?q=paraula" replace />;

const PageRoute = () => {
  const { slug } = useParams();
  return <UniversalPageLegacy slug={slug} />;
};

const SlugPageRoute = ({ slug }) => <UniversalPageLegacy slug={slug} />;

const AccessibilitatRoute = () => {
  const { setIsAccessibilitatOpen } = useNavigationActions();

  useEffect(() => {
    setIsAccessibilitatOpen(true);
    return () => setIsAccessibilitatOpen(false);
  }, [setIsAccessibilitatOpen]);

  return <AccessibilitatUniversal />;
};

const App = () => {
  const isLowEnd = useLowEndDevice();
  const { requestPersist, checkBattery } = useTrellatPersist();

  useEffect(() => {
    const onErr = (ev) => logger.error('Error global interceptat:', ev.error || ev.message);
    const onRej = (ev) => logger.error('Rebuig no gestionat:', ev.reason);
    window.addEventListener('error', onErr);
    window.addEventListener('unhandledrejection', onRej);
    return () => {
      window.removeEventListener('error', onErr);
      window.removeEventListener('unhandledrejection', onRej);
    };
  }, []);

  useEffect(() => {
    if (isLowEnd) document.body.classList.add('low-end-device');
    else document.body.classList.remove('low-end-device');
  }, [isLowEnd]);

  const hidratatRef = useRef(false);

  useEffect(() => {
    if (hidratatRef.current) return;
    let hydTimer;
    const marcarHidratat = () => {
      if (document.documentElement.dataset.hydrated) return;
      hidratatRef.current = true;
      requestAnimationFrame(() => {
        document.documentElement.dataset.hydrated = '1';
        setTimeout(() => document.getElementById('sp-shell-sk')?.remove(), 1000);
        document.getElementById('fatal-fallback')?.remove();
      });
    };
    if (isLowEnd) hydTimer = setTimeout(marcarHidratat, 60);
    else marcarHidratat();
    const runPersist = () => {
      requestPersist();
      checkBattery();
    };
    const timerId = setTimeout(runPersist, isLowEnd ? 900 : 450);
    return () => { 
      if (hydTimer) clearTimeout(hydTimer);
      clearTimeout(timerId);
    };
  }, [isLowEnd]);

  return (
    <>
      <SEO />
      <VisorNano />
      <ErrorBoundary fallbackMessage="Excepció Nuclear Detectada al Mas.">
        <BackgroundWorkers />
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Navigate to="/chats" replace />} />
            <Route path="login" element={<Navigate to="/registre" replace />} />
            <Route path="registre" element={<Register />} />
            <Route path="mur" element={<Feed />} />
            <Route path="mur/:id" element={<ResourceDetail />} />
            <Route path="post/:id" element={<ResourceDetail />} />
            <Route path="mercat" element={<Marketplace />} />
            <Route path="mercat/:id" element={<ResourceDetail />} />
            <Route path="page/:slug" element={<PageRoute />} />
            <Route path="connectar" element={<ConnectarPage />} />
            <Route path="cerca" element={<CercaPage />} />
            <Route path="hub" element={<HubView />} />
            <Route path="perfil" element={<ProfileView />} />
            <Route path="perfil/:id" element={<ProfileView />} />
            <Route path="pobles/:id" element={<ProfileView />} />
            <Route path="gent/:id" element={<ProfileView />} />
            <Route path="empresa/:id" element={<ProfileView />} />
            <Route path="ajuntament/:id" element={<ProfileView />} />
            <Route path="grup/:id" element={<ProfileView />} />
            <Route path="agents" element={<AgentDirectory />} />
            <Route path="visio" element={<VisionView />} />
            <Route path="iaia" element={<IAIAChatRedirect />} />
            <Route path="traduccions" element={<Translations />} />
            <Route path="accessibilitat" element={<AccessibilitatRoute />} />
            <Route path="arxiu" element={<Archive />} />
            <Route path="arxiu/coleccio/:collection" element={<Archive />} />
            <Route path="arxiu/:id" element={<ResourceDetail />} />
            <Route path="buscador-ajudes" element={<BuscadorAjudes />} />
            <Route path="control-general" element={<ControlGeneral />} />
            <Route path="chrome-145" element={<Chrome145Report />} />
            <Route path="dafo/:id" element={<DAFOPage />} />
            <Route path="admin" element={<AdminPanel />} />
            <Route path="solatge" element={<SolatgeConsole />} />
            <Route path="utilitats" element={<Utilitats />} />
            <Route path="iaia-sandbox" element={<IAIASandbox />} />
            <Route path="ofici" element={<OficiDocumentacio />} />
            <Route path="ofici/:id" element={<OficiDocumentacio />} />
            <Route path="ofici/menu" element={<MenuManagementView />} />
            <Route path="ofici/categories" element={<CategoryManager />} />
            <Route path="ofici/xats/*" element={<ChatManager />} />
            <Route path="xat" element={<Navigate to="/chats" replace />} />
            <Route path="xat/:id" element={<ChatDetail />} />
            <Route path="pobles" element={<Pobles />} />
            <Route path="events" element={<MasterCalendar />} />
            <Route path="mapa" element={<Map />} />
            <Route path="multimedia" element={<GlobalAssetAlbum />} />
            <Route path="notes" element={<Notes />} />
            <Route path="disseny" element={<DesignSystem />} />
            <Route path="ia" element={<AlmaPage />} />
            <Route path="anima" element={<Navigate to="/ia" replace />} />
            <Route path="manual" element={<ManualPage />} />
            <Route path="versions" element={<SlugPageRoute slug="versions" />} />
            <Route path="iaies-mundials" element={<SlugPageRoute slug="iaies-mundials" />} />

            {/* NOUS ENDPOINTS UNIVERSALS NETS */}
            <Route path="el-projecte" element={<Navigate to="/projecte" replace />} />
            <Route path="manifest" element={<Navigate to="/projecte" replace />} />
            <Route path="projecte" element={<UniversalPage title="El Projecte" icon="⚙️" htmlContent={HUMAN_PROJECT_HTML} />} />
            <Route path="skills" element={<UniversalPage title="Skills" icon="📈" htmlContent={SKILLS_HTML} />} />
            <Route path="constitucio" element={<UniversalPage title="La Constitució" icon="⚖️" htmlContent={CONSTITUCIO_HTML} />} />
            <Route path="legal" element={<UniversalPage title="Legal i Privacitat" icon="⚖️" htmlContent={"<h2>Política de Privacitat</h2><p>Treballem sota codi lliure i respectem l'arquitectura local. Les teues dades viuen al teu dispositiu i als servidors P2P encriptats de Sóc de Poble.</p>"} />} />
            <Route path="roadmap" element={<UniversalPage title="Full de Ruta" icon="🛣️" htmlContent={"<h2>Pròxims Passos</h2><p>L'optimització de UniversalPage ja està integrada. Continuarem amb CRDT sync asíncrona i ampliació del Mercat P2P.</p>"} />} />
            <Route path="ruta" element={<SlugPageRoute slug="ruta" />} />
            <Route path="tools/recipe" element={<ToolRecipeRedirect />} />
            <Route path="tools/diccionari" element={<ToolDictionaryRedirect />} />

            <Route path="*" element={<Navigate to="/mur" replace />} />
          </Route>
        </Routes>
      </ErrorBoundary>
    </>
  );
};

export default App;
