import React, { useState } from 'react';
import { FileText, Scale, MessageSquare, Shield, Home, Building } from 'lucide-react';
import AppShell from './components/AppShell';
import NDAGenerator from './components/NDAGenerator';
import TenancyGenerator from './components/TenancyGenerator';
import LegalExplainer from './components/LegalExplainer';
import Hero from './components/Hero';

function App() {
  const [activeView, setActiveView] = useState('home');

  const renderView = () => {
    switch (activeView) {
      case 'nda':
        return <NDAGenerator onBack={() => setActiveView('home')} />;
      case 'tenancy':
        return <TenancyGenerator onBack={() => setActiveView('home')} />;
      case 'explainer':
        return <LegalExplainer onBack={() => setActiveView('home')} />;
      default:
        return <Hero onNavigate={setActiveView} />;
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <AppShell activeView={activeView} onNavigate={setActiveView}>
        {renderView()}
      </AppShell>
    </div>
  );
}

export default App;