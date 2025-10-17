import React from 'react';
import { Users } from 'lucide-react';
import UserCard from './UserCard'; 
import LoadingAndError from './LoadingAndError'; 
import { initialFormState } from '../App'; 

const UserDashboard = ({ 
    users, isLoading, error, theme, fetchUsers, setView, setForm, setError,
    handleDelete, navigateToEdit, handleFollowToggle, currentUserId
}) => {
    
    const currentUser = users.find(u => u.user_id === currentUserId);
    const otherUsers = users.filter(u => u.user_id !== currentUserId);

    return (
        <div className="p-6 md:p-8">
            <h1 className={`text-3xl font-extrabold mb-6 flex items-center ${
                theme === 'dark' ? 'text-white' : 'text-indigo-500'
            }`}>
                <Users className="w-8 h-8 mr-3 text-indigo-500" /> User Dashboard ({users.length} Users)
            </h1>

            <div className="flex justify-between items-center mb-8">
                <button
                    onClick={() => { setView("create"); setForm(initialFormState); setError(''); }}
                    className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl shadow-md hover:bg-indigo-700 transition duration-150 transform hover:scale-[1.02]"
                >
                    + Create New User
                </button>
                <button
                    onClick={fetchUsers}
                    className={`px-5 py-2.5 rounded-xl transition duration-150 ${
                        theme === 'light' ? 'bg-gray-200 text-gray-800 hover:bg-gray-300' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                >
                    Refresh Data
                </button>
            </div>
            
            <LoadingAndError isLoading={isLoading} error={error} theme={theme} />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

                {/* Current User always on top */}
                {currentUser && (
                    <UserCard
                        key={currentUser.user_id}
                        user={currentUser}
                        onDelete={handleDelete}
                        onEdit={navigateToEdit}
                        onFollowToggle={handleFollowToggle}
                        currentUserId={currentUserId}
                        theme={theme}
                    />
                )}

                {/* Other users */}
                {!isLoading && otherUsers.map(u => (
                    <UserCard
                        key={u.user_id}
                        user={u}
                        onDelete={handleDelete}
                        onEdit={navigateToEdit}
                        onFollowToggle={handleFollowToggle}
                        currentUserId={currentUserId}
                        theme={theme}
                    />
                ))}

                {!isLoading && users.length === 0 && (
                    <div className={`col-span-full text-center py-10 text-lg ${theme === 'light' ? 'text-gray-500' : 'text-gray-400'}`}>
                        No users found. Start by creating a new user!
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserDashboard;
