import React from 'react';
import { Trash2 } from 'lucide-react';

const ConfirmationModal = ({ visible, message, onConfirm, onCancel, theme }) => {
    if (!visible) return null;

    const modalClasses = `fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4`;
    const innerModalClasses = `rounded-xl shadow-2xl w-full max-w-sm p-6 transform transition-all duration-300 ${
        theme === 'dark' ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-800'
    }`;
    const buttonClasses = `px-4 py-2 rounded-xl transition font-semibold ${
        theme === 'light' ? 'border border-gray-300 text-gray-700 hover:bg-gray-100' : 'border border-gray-600 text-gray-300 hover:bg-gray-700'
    }`;

    return (
        <div className={modalClasses}>
            <div className={innerModalClasses}>
                <h3 className="text-xl font-bold mb-4 border-b pb-2 text-indigo-500 flex items-center">
                    <Trash2 className="w-5 h-5 mr-2 text-red-500" /> Confirm Action
                </h3>
                <p className="mb-6 text-gray-500 dark:text-gray-400">{message}</p>
                <div className="flex justify-end space-x-3">
                    <button
                        onClick={onCancel}
                        className={buttonClasses}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition font-semibold shadow-md shadow-red-600/30"
                    >
                        Confirm
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmationModal;
