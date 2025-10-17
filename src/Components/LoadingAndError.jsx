import React from 'react';
import { Loader } from 'lucide-react';

const LoadingAndError = ({ isLoading, error, theme }) => {
    if (isLoading) {
        return (
            <div className="text-center py-8 text-indigo-500 font-semibold flex justify-center items-center">
                <Loader className="animate-spin mr-2" /> Loading data...
            </div>
        );
    }
    if (error) {
        return (
            <div className={`text-red-400 p-4 rounded-xl mb-4 border font-medium ${
                theme === 'light' ? 'bg-red-100 border-red-400' : 'bg-red-800/20 border-red-700'
            }`}>{error}</div>
        );
    }
    return null;
}

export default LoadingAndError;
