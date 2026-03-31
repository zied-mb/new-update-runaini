import React, { useState, useEffect, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ProfileProvider } from './context/ProfileContext';
import { AdminProvider } from './context/AdminContext';
import { PlayerProvider } from './context/PlayerContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import SignupForm from './pages/SignupForm';
import ForgotPassword from './pages/ForgotPassword';
import LoginForm from './pages/LoginForm';
import ScrollToTop from './components/ScrollToTop';
import NotFound from './pages/NotFound';
import PricingPage from './pages/PricingPage';

import AdministrationLayout from './layouts/AdministrationLayout';
import AdministrationDashboard from './pages/administration/administrationdashboard/AdministrationDashboard';
import PlayerManagement from './pages/administration/playermanagement/PlayerManagement';
import PlayerProfileDesktop from './pages/administration/playermanagement/PlayerProfile';
import CoachManagement from './pages/administration/coachmanagement/CoachManagement';
import AgendaManagement from './pages/administration/agendamanagement/AgendaManagement';
import PaymentManagement from './pages/administration/paymentmanagement/PaymentManagement';
import Settings from './pages/administration/settings/Settings';
import Profile from './pages/administration/academyprofile/Profile';
import Contact from './pages/administration/contact/Contact';
import EventsManagement from './pages/administration/eventsmanagement/EventsManagement';
import CreateEvent from './pages/administration/eventsmanagement/CreateEvent';
import EventDetail from './pages/administration/eventsmanagement/EventDetail';

import CoachLayout from './layouts/CoachLayout';
import CoachPlayers from './pages/coach/CoachPlayers';
import CoachMatches from './pages/coach/CoachMatches';
import VideoAnalysis from './pages/coach/VideoAnalysis';
import CreateTraining from './pages/coach/CreateTraining';
import CoachAgenda from './pages/coach/CoachAgenda';
import CoachProfile from './pages/coach/CoachProfile';
import CoachSettings from './pages/coach/CoachSettings';
import CoachDashboard from './pages/coach/CoachDashboard';

import PlayerLayout from './layouts/PlayerLayout';
import PlayersDashboard from './pages/players/PlayersDashboard';
import Training from './pages/players/Training';
import Performance from './pages/players/Performance';
import Analysis from './pages/players/Analysis';
import Feedback from './pages/players/Feedback';
import PlayerProfile from './pages/players/PlayerProfile';
import PlayerSettings from './pages/players/PlayerSettings';



function Layout({ children }) {
  const location = useLocation();
  const pathname = location.pathname.toLowerCase();

  // Liste mte3 el routes elli dima FullScreen (Auth + Dashboards)
  const noLayoutPrefixes = [
    '/signup',
    '/login',
    '/forgot-password',
    '/administration',
    '/coach',
    '/players'
  ];

  // ✅ Na3mlou check: ken el path yabda b ay wa7da mel prefixes, ma n'affichouch Navbar/Footer
  const isFullScreen = noLayoutPrefixes.some(prefix => pathname.startsWith(prefix));

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a]">
      <ScrollToTop />

      {/* 🛠️ Ma dho'hrou ken ki nabdaw fil Home, Pricing, etc. */}
      {!isFullScreen && <Navbar />}

      <main className={`flex-grow ${(!isFullScreen && pathname !== '/') ? 'mt-16' : ''}`}>
        {children}
      </main>

      {!isFullScreen && <Footer />}
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [players, setPlayers] = useState([]);
  const [coaches, setCoaches] = useState([]);
  const [events, setEvents] = useState(() => {
    const savedEvents = localStorage.getItem('events');
    return savedEvents ? JSON.parse(savedEvents) : [];
  });

  // ✅ Syncing Logic mel Backend farchka
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) setUser(storedUser);
  }, []);

  const handleLogin = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.clear(); // Nadhfou kol chay m3a ba3dhou
    setUser(null);
    window.location.href = '/login';
  };

  return (
    <ProfileProvider>
      <AdminProvider>
        <PlayerProvider>
          <Router>
            <Layout>
              <Routes>
                <Route path="*" element={<NotFound />} />
                <Route path="/" element={<Home />} />
                <Route path="/signup" element={<SignupForm />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/pricing" element={<PricingPage />} />
                <Route path="/login" element={<LoginForm onLogin={handleLogin} />} />
                <Route path="/logout" element={<LoginForm onLogout={handleLogout} />} />

                {/* --- Administration Routes --- */}
                <Route path="/administration" element={<AdministrationLayout />}>
                  <Route index element={<AdministrationDashboard players={players} coaches={coaches} events={events} />} />
                  <Route path="dashboard" element={<AdministrationDashboard players={players} coaches={coaches} events={events} />} />
                  <Route path="profile" element={<Profile />} />
                  <Route path="player-management" element={<PlayerManagement players={players} setPlayers={setPlayers} />} />
                  <Route path="player-profile/:id" element={<PlayerProfileDesktop />} />
                  <Route path="coach-management" element={<CoachManagement coaches={coaches} setCoaches={setCoaches} />} />
                  <Route path="events-management" element={<EventsManagement />} />
                  <Route path="create-event" element={<CreateEvent />} />
                  <Route path="event/:id" element={<EventDetail />} />
                  <Route path="agenda-management" element={<AgendaManagement events={events} players={players} coaches={coaches} />} />
                  <Route path="payment-management" element={<PaymentManagement players={players} />} />
                  <Route path="settings" element={<Settings />} />
                  <Route path="contact" element={<Contact />} />
                </Route>

                {/* --- Coach Routes --- */}
                <Route path="/coach" element={<CoachLayout />}>
                  <Route index element={<CoachDashboard />} />
                  <Route path="dashboard" element={<CoachDashboard />} />
                  <Route path="players" element={<CoachPlayers />} />
                  <Route path="training" element={<CreateTraining />} />
                  <Route path="agenda" element={<CoachAgenda />} />
                  <Route path="matches" element={<CoachMatches />} />
                  <Route path="profile" element={<CoachProfile />} />
                  <Route path="settings" element={<CoachSettings />} />
                  <Route path="video/:id" element={<VideoAnalysis />} />
                </Route>

                {/* --- Player Routes --- */}
                <Route path="/players" element={<PlayerLayout />}>
                  <Route index element={<PlayersDashboard />} />
                  <Route path="training" element={<Training />} />
                  <Route path="performance" element={<Performance />} />
                  <Route path="analysis" element={<Analysis />} />
                  <Route path="feedback" element={<Feedback />} />
                  <Route path="profile" element={<PlayerProfile />} />
                  <Route path="settings" element={<PlayerSettings />} />
                </Route>
              </Routes>
            </Layout>
          </Router>
        </PlayerProvider>
      </AdminProvider>
    </ProfileProvider>
  );
}

export default App;