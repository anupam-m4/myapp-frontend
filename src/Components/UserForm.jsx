import React from 'react';
import { Loader } from 'lucide-react';

const UserForm = ({ title, form, setForm, handleSubmit, onCancel, isLoading, error, theme }) => {
    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === "photo_file") setForm(prev => ({ ...prev, photo_file: files[0] }));
        else setForm(prev => ({ ...prev, [name]: value }));
    };

    const containerClasses = `max-w-xl mx-auto p-8 rounded-2xl shadow-2xl border ${
        theme === 'light' ? 'bg-white border-gray-200' : 'bg-gray-800 border-gray-700'
    }`;
    const inputClasses = `border p-3 w-full rounded-lg transition-colors ${
        theme === 'light' 
            ? 'bg-gray-50 border-gray-300 text-gray-800 focus:border-indigo-500' 
            : 'bg-gray-700 border-gray-600 text-white focus:border-indigo-400'
    }`;

    return (
        <div className={containerClasses}>
            <h2 className={`text-3xl font-extrabold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>{title}</h2>
            {error && <div className="text-red-400 bg-red-800/20 p-3 rounded-lg mb-4 border border-red-700">{error}</div>}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <input name="first_name" value={form.first_name} onChange={handleChange} placeholder="First Name" required className={inputClasses} />
                    <input name="last_name" value={form.last_name} onChange={handleChange} placeholder="Last Name" required className={inputClasses} />
                </div>
                <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="Email" required className={inputClasses} />
                <input name="phone" value={form.phone} onChange={handleChange} type="tel" placeholder="Phone (Optional)" className={inputClasses} />
                <div>
                    <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Date of Birth (Required)</label>
                    <input name="date_of_birth" type="date" value={form.date_of_birth} onChange={handleChange} required className={inputClasses} />
                </div>
                <div>
                    <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Profile Photo (Optional)</label>
                    <input type="file" name="photo_file" onChange={handleChange} className={`mt-1 block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold transition ${
                        theme === 'light' ? 'file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 text-gray-500' : 'file:bg-indigo-900 file:text-indigo-300 hover:file:bg-indigo-800 text-gray-400'
                    }`} />
                </div>

                <div className="flex justify-end gap-3 pt-4">
                    <button
                        type="button"
                        onClick={onCancel}
                        className={`px-6 py-2 rounded-xl transition border ${
                            theme === 'light' ? 'border-gray-300 text-gray-700 hover:bg-gray-100' : 'border-gray-600 text-gray-300 hover:bg-gray-700'
                        }`}
                        disabled={isLoading}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="px-6 py-2 bg-indigo-600 text-white rounded-xl shadow-md hover:bg-indigo-700 transition disabled:opacity-50"
                    >
                        {isLoading ? <Loader className="w-5 h-5 animate-spin mx-auto" /> : title.includes('Create') ? "Create User" : "Save Changes"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default UserForm;
