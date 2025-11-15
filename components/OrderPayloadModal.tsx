
import React, { useEffect } from 'react';
import { NobitexPayload } from '../types';
import { CloseIcon } from './icons';

interface OrderPayloadModalProps {
  payload: NobitexPayload;
  onClose: () => void;
}

const OrderPayloadModal: React.FC<OrderPayloadModalProps> = ({ payload, onClose }) => {
  
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl w-full max-w-md m-4 transform transition-all duration-300 animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-slate-700">
          <h2 className="text-lg font-bold text-slate-100">Nobitex Order Payload</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>
        <div className="p-4">
            <p className="text-sm text-slate-400 mb-4">
                This is the generated JSON payload to be sent to the Nobitex API. The system does <strong className="text-yellow-400">not</strong> execute this automatically.
            </p>
            <pre className="bg-slate-900 text-cyan-300 p-4 rounded-lg overflow-x-auto text-sm font-mono border border-slate-700">
                {JSON.stringify(payload, null, 2)}
            </pre>
        </div>
         <div className="p-4 bg-slate-800/50 border-t border-slate-700 text-right">
             <button
                onClick={onClose}
                className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded-lg transition-colors"
            >
                Close
            </button>
         </div>
      </div>
    </div>
  );
};

export default OrderPayloadModal;
