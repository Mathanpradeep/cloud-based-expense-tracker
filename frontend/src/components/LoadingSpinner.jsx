import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ label = 'Loading cloud data...' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 space-y-3">
      <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
      {label && <p className="text-xs font-medium text-slate-400">{label}</p>}
    </div>
  );
};

export default LoadingSpinner;
