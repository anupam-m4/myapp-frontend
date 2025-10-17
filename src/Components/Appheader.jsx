import React from 'react';
import { Moon, Sun } from 'lucide-react';

const AppHeader = ({ theme, toggleTheme }) => {
    const headerClasses = `shadow-lg border-b ${
        theme === 'light' ? 'bg-white border-gray-200' : 'bg-gray-800 border-gray-700'
    }`;
    
    return (
        <header className={headerClasses}>
            <div className="max-w-7xl mx-auto py-4 px-6 flex justify-between items-center">
                <span className="text-2xl font-black text-indigo-500 tracking-wider">USER MANAGER</span>
                <button 
                    onClick={toggleTheme} 
                    className={`p-2 rounded-full transition-all duration-300 ${
                        theme === 'light' 
                            ? 'bg-gray-200 hover:bg-gray-300 text-gray-800' 
                            : 'bg-gray-700 hover:bg-gray-600 text-white'
                    }`}
                    aria-label="Toggle dark mode"
                >
                    {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                </button>
            </div>
        </header>
    );
};

export default AppHeader;
