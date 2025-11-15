
import React from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <div className="min-h-screen bg-slate-900 font-sans">
      <Header />
      <main className="p-4 sm:p-6 lg:p-8">
        <Dashboard />
      </main>
      <footer className="text-center p-4 text-xs text-slate-500">
        <p>Disclaimer: This is a UI simulation for an AI Crypto Trading Assistant. It does not connect to real exchanges and does not execute trades. All data is randomly generated for demonstration purposes.</p>
      </footer>
    </div>
  );
}

export default App;
