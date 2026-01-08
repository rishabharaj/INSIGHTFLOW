import React, { useState } from 'react';
import { Navbar, Footer } from './components';
import { 
  LandingView, 
  DashboardView, 
  DataIntegrationView, 
  AIAgentView, 
  ReportsView,
  UserProfileView
} from './pages';

const App = () => {
  const [activeTab, setActiveTab] = useState('Home');

  const renderContent = () => {
    switch (activeTab) {
      case 'Home':
        return <LandingView onGetStarted={() => setActiveTab('Dashboard')} />;
      case 'Dashboard':
        return <DashboardView setActiveTab={setActiveTab} />;
      case 'Data Integration':
        return <DataIntegrationView />;
      case 'AI Agent':
        return <AIAgentView />;
      case 'Reports':
        return <ReportsView />;
      case 'Profile':
        return <UserProfileView setActiveTab={setActiveTab} />;
      default:
        return <DashboardView setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="transition-all duration-300 ease-in-out pb-10">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
