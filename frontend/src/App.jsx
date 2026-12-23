import React, { useEffect, useState } from 'react';
import { AeroNexusProvider } from './context/AeroNexusContext';
import { AppLayout } from './components/AppLayout';
import { ToastContainer } from './components/ToastContainer';

import { HomePage } from './pages/HomePage';
import { DashboardPage } from './pages/DashboardPage';
import { PassengersPage } from './pages/PassengersPage';
import { RiskAnalysisPage } from './pages/RiskAnalysisPage';
import { AgentsControlRoomPage } from './pages/AgentsControlRoomPage';
import { SmartRebookingPage } from './pages/SmartRebookingPage';
import { ChatbotPage } from './pages/ChatbotPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { AssistancePage } from './pages/AssistancePage';
import { DisruptionSimulatorPage } from './pages/DisruptionSimulatorPage';
import { ReportsPage } from './pages/ReportsPage';
import { AboutPage } from './pages/AboutPage';

function AeroNexusApp() {
  const [currentPage, setCurrentPage] = useState(() => {
    const hash = window.location.hash.replace('#', '');
    return hash || 'home';
  });
  const [selectedPassengerId, setSelectedPassengerId] = useState(null);

  useEffect(() => {
    window.location.hash = currentPage;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const navigate = (page) => setCurrentPage(page);

  const renderInnerPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage onNavigate={navigate} />;
      case 'passengers':
        return (
          <PassengersPage
            onNavigate={navigate}
            onSelectPassengerForAction={(id) => setSelectedPassengerId(id)}
          />
        );
      case 'risk-analysis':
        return <RiskAnalysisPage />;
      case 'agents':
        return <AgentsControlRoomPage />;
      case 'rebooking':
        return <SmartRebookingPage preselectedPassengerId={selectedPassengerId} />;
      case 'chatbot':
        return <ChatbotPage />;
      case 'notifications':
        return <NotificationsPage preselectedPassengerId={selectedPassengerId} />;
      case 'assistance':
        return <AssistancePage preselectedPassengerId={selectedPassengerId} />;
      case 'simulator':
        return <DisruptionSimulatorPage onNavigate={navigate} />;
      case 'reports':
        return <ReportsPage />;
      case 'about':
        return <AboutPage />;
      default:
        return <DashboardPage onNavigate={navigate} />;
    }
  };

  return (
    <>
      {currentPage === 'home' ? (
        <HomePage onNavigate={navigate} />
      ) : (
        <AppLayout currentPage={currentPage} onNavigate={navigate}>
          {renderInnerPage()}
        </AppLayout>
      )}
      <ToastContainer />
    </>
  );
}

export default function App() {
  return (
    <AeroNexusProvider>
      <AeroNexusApp />
    </AeroNexusProvider>
  );
}
