import React from 'react';
import { Scale, FileText, MessageSquare, Home } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const AppShell = ({ children, activeView, onNavigate }) => {
  const navigationItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'nda', label: 'NDA Generator', icon: Shield },
    { id: 'tenancy', label: 'Tenancy Agreement', icon: FileText },
    { id: 'explainer', label: 'Legal Explainer', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Scale className="h-8 w-8 text-accent" />
              <h1 className="text-xl font-bold text-primary">LegalEase AI</h1>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeView === item.id
                        ? 'bg-accent text-white'
                        : 'text-primary hover:bg-bg'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Wallet Connect */}
            <div className="hidden sm:block">
              <ConnectButton />
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-border">
          <div className="px-4 py-2">
            <div className="flex space-x-1 overflow-x-auto">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`flex items-center space-x-1 px-3 py-2 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                      activeView === item.id
                        ? 'bg-accent text-white'
                        : 'text-primary hover:bg-bg'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-2 flex justify-center">
              <ConnectButton />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-sm text-primary/60">
            <p>© 2024 LegalEase AI. AI-powered legal documents for everyone.</p>
            <p className="mt-2">
              <span className="text-destructive">Disclaimer:</span> Generated documents are for informational purposes. 
              Consult a qualified lawyer for complex legal matters.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AppShell;