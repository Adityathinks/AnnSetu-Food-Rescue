import React from 'react';
import { useSocket } from '../context/SocketContext';
import { Sparkles, X, CheckCircle, AlertCircle } from 'lucide-react';

export const LiveToast = () => {
  const { liveEvent, dismissLiveEvent } = useSocket();

  if (!liveEvent) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-slate-900 text-white rounded-2xl shadow-2xl p-4 border border-slate-700 animate-bounce duration-500">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs tracking-wide uppercase">
          <Sparkles className="w-4 h-4" />
          <span>Real-Time Broadcast</span>
        </div>
        <button
          onClick={dismissLiveEvent}
          className="text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="mt-2 text-sm font-semibold text-white">
        {liveEvent.title}
      </div>
      <div className="mt-1 text-xs text-slate-300 leading-relaxed">
        {liveEvent.message}
      </div>

      <div className="mt-2 text-[10px] text-slate-400">
        Updated just now via WebSocket stream
      </div>
    </div>
  );
};
