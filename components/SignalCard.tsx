
import React, { useState, useCallback } from 'react';
import { Signal, SignalAction, RiskLevel, NobitexPayload } from '../types';
import { getSignalAnalysis } from '../services/geminiService';
import { ArrowUpIcon, ArrowDownIcon, TrendUpIcon, TrendDownIcon, TrendSidewaysIcon, AlertIcon, SparklesIcon, DocumentIcon, LoadingIcon } from './icons';

interface SignalCardProps {
  signal: Signal;
  onViewPayload: (payload: NobitexPayload) => void;
}

const riskColorMap: { [key in RiskLevel]: string } = {
  [RiskLevel.LOW]: 'bg-green-500/20 text-green-400 border-green-500/30',
  [RiskLevel.MEDIUM]: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  [RiskLevel.HIGH]: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  [RiskLevel.EXTREME]: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const SignalCard: React.FC<SignalCardProps> = ({ signal, onViewPayload }) => {
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const isBuy = signal.action === SignalAction.BUY;

  const handleGetAIAnalysis = useCallback(async () => {
    setIsLoadingAi(true);
    setAiAnalysis(null);
    try {
      const analysis = await getSignalAnalysis(signal);
      setAiAnalysis(analysis);
    } catch (error) {
      setAiAnalysis("Failed to retrieve AI analysis. Please try again.");
    } finally {
      setIsLoadingAi(false);
    }
  }, [signal]);
  
  const getTrendIcon = () => {
    switch(signal.trend_direction) {
      case 'Upward': return <TrendUpIcon className="h-5 w-5 text-green-400" />;
      case 'Downward': return <TrendDownIcon className="h-5 w-5 text-red-400" />;
      default: return <TrendSidewaysIcon className="h-5 w-5 text-yellow-400" />;
    }
  };

  return (
    <div className={`bg-slate-800/50 border ${isBuy ? 'border-green-500/30' : 'border-red-500/30'} rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-cyan-500/20 hover:scale-[1.02]`}>
      <div className={`p-4 border-b ${isBuy ? 'border-green-500/20 bg-green-500/10' : 'border-red-500/20 bg-red-500/10'} flex justify-between items-center`}>
        <div className="flex items-center gap-3">
          {isBuy ? <ArrowUpIcon className="h-8 w-8 text-green-400" /> : <ArrowDownIcon className="h-8 w-8 text-red-400" />}
          <div>
            <h3 className="text-xl font-bold text-slate-100">{signal.symbol}</h3>
            <p className={`text-sm font-semibold ${isBuy ? 'text-green-400' : 'text-red-400'}`}>{signal.action}</p>
          </div>
        </div>
        <div className="text-right">
            <p className="text-xs text-slate-400">{signal.timeframe}</p>
            <p className="font-mono text-lg text-slate-200">{signal.entry_price}</p>
        </div>
      </div>
      
      <div className="p-4 space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-slate-700/50 p-2 rounded-md">
            <p className="text-xs text-slate-400">Stop-Loss</p>
            <p className="font-mono text-red-400">{signal.stop_loss}</p>
          </div>
          <div className="bg-slate-700/50 p-2 rounded-md">
            <p className="text-xs text-slate-400">Take-Profit</p>
            <p className="font-mono text-green-400">{signal.take_profit}</p>
          </div>
        </div>

        <div className="text-xs space-y-2 bg-slate-700/30 p-3 rounded-lg">
          <p className="text-slate-300 font-semibold">{signal.strategy}</p>
          <p className="text-slate-400">{signal.reasoning}</p>
          {signal.alert && <div className="flex items-center gap-2 text-yellow-400 pt-1"><AlertIcon className="h-4 w-4" /><span>Alert: {signal.alert}</span></div>}
        </div>

        <div className="flex justify-between items-center text-xs text-slate-300">
          <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border ${riskColorMap[signal.risk_level]}`}>
            Risk: {signal.risk_level}
          </div>
           <div className="flex items-center gap-1.5">
            {getTrendIcon()}
            <span>{signal.trend_direction}</span>
          </div>
          <div className="font-semibold">Conf: <span className="text-cyan-400">{signal.confidence}</span></div>
        </div>

         {isLoadingAi && (
          <div className="flex items-center justify-center gap-2 p-2 bg-slate-700/50 rounded-lg text-slate-300">
            <LoadingIcon className="h-5 w-5 animate-spin" />
            <span>Getting AI analysis...</span>
          </div>
        )}
        {aiAnalysis && (
            <div className="p-3 bg-slate-900/50 rounded-lg border border-slate-700">
              <p className="text-xs text-cyan-400 font-bold mb-1">Gemini Analysis</p>
              <p className="text-xs text-slate-300 leading-relaxed">{aiAnalysis}</p>
            </div>
        )}

      </div>
      
      <div className="p-2 bg-slate-800/70 grid grid-cols-2 gap-2">
        <button onClick={handleGetAIAnalysis} disabled={isLoadingAi} className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-bold rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            <SparklesIcon className="h-4 w-4" />
            <span>AI Analysis</span>
        </button>
        <button onClick={() => onViewPayload(signal.nobitex_payload)} className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold rounded-md transition-colors">
            <DocumentIcon className="h-4 w-4" />
            <span>View Payload</span>
        </button>
      </div>
    </div>
  );
};

export default SignalCard;
