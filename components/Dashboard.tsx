
import React, { useState, useCallback } from 'react';
import useMockTradingData from '../hooks/useMockTradingData';
import SignalCard from './SignalCard';
import OrderPayloadModal from './OrderPayloadModal';
import { Signal, NobitexPayload } from '../types';
import { PlusIcon, RefreshIcon } from './icons';

const Dashboard: React.FC = () => {
  const { signals, addSignal, clearSignals } = useMockTradingData(5);
  const [selectedPayload, setSelectedPayload] = useState<NobitexPayload | null>(null);

  const handleViewPayload = useCallback((payload: NobitexPayload) => {
    setSelectedPayload(payload);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedPayload(null);
  }, []);
  
  const sortedSignals = [...signals].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-100">Live Trading Signals</h2>
        <div className="flex items-center gap-2">
            <button
                onClick={addSignal}
                className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200"
            >
                <PlusIcon className="h-5 w-5" />
                <span>New Signal</span>
            </button>
            <button
                onClick={clearSignals}
                className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold py-2 px-4 rounded-lg transition-colors duration-200"
            >
                <RefreshIcon className="h-5 w-5" />
                <span>Clear All</span>
            </button>
        </div>
      </div>

      {sortedSignals.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedSignals.map((signal) => (
            <SignalCard key={signal.id} signal={signal} onViewPayload={handleViewPayload} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-slate-800/50 rounded-lg">
          <p className="text-slate-400">No active signals. The system is monitoring markets...</p>
          <p className="text-sm text-slate-500 mt-2">Click "New Signal" to generate a sample signal.</p>
        </div>
      )}
      
      {selectedPayload && <OrderPayloadModal payload={selectedPayload} onClose={handleCloseModal} />}
    </div>
  );
};

export default Dashboard;
