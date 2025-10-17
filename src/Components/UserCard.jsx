import React from 'react';
import { Edit, Trash2 } from 'lucide-react';

const UserCard = ({ user, onDelete, onEdit, onFollowToggle, currentUserId, theme }) => {
  
  const isCurrentUser = user.user_id === currentUserId;

  const isFollowing = user.followers_list?.some(f => f.user_id === currentUserId);

  const cardBgClass = theme === 'light' ? 'bg-white' : 'bg-gray-800';
  const cardShadowClass = theme === 'light' ? 'shadow-xl hover:shadow-2xl' : 'shadow-lg hover:shadow-xl shadow-gray-700/50';
  
  const cardBorderClass = isCurrentUser 
    ? 'border-4 border-indigo-500 shadow-lg shadow-indigo-400/40'  
    : 'border border-gray-200 dark:border-gray-700';

  const handleImgError = (e) => {
    e.target.src = 'https://placehold.co/150x150/d1d5db/374151?text=User';
  };

  return (
    <div className={`${cardBgClass} ${cardBorderClass} ${cardShadowClass} rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1`}>

      {/* User Info */}
      <div className="flex items-center space-x-4 mb-4">
        <img 
          src={user.photo_url || 'https://placehold.co/150x150/d1d5db/374151?text=User'}
          alt={`${user.first_name}'s photo`}
          onError={handleImgError}
          className="w-16 h-16 rounded-full object-cover border-2 border-indigo-400"
        />
        <div className="flex-1">
          <h2 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {user.first_name} {user.last_name} {isCurrentUser && '(You)'}
          </h2>
          <p className="text-sm text-gray-500 truncate">{user.email}</p>
        </div>
      </div>

      {/* Followers / Following Counts */}
      <div className={`grid grid-cols-2 gap-2 text-center mb-4 pt-3 ${theme === 'light' ? 'border-t border-gray-200' : 'border-t border-gray-700'}`}>
        <div className="flex flex-col items-center">
          <p className="text-xl font-extrabold text-indigo-500">{user.followers_count || 0}</p>
          <p className="text-xs text-gray-500">Followers</p>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-xl font-extrabold text-indigo-500">{user.following_count || 0}</p>
          <p className="text-xs text-gray-500">Following</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-3 mt-2">
        <button
          onClick={() => onEdit(user.user_id)}
          className="flex-1 flex justify-center items-center bg-blue-500 text-white text-sm py-2 rounded-xl hover:bg-blue-600 transition"
        >
          <Edit className="w-4 h-4 mr-1" /> Edit
        </button>

        <button
          onClick={() => onDelete(user.user_id)}
          className="bg-red-500 text-white text-sm py-2 px-3 rounded-xl hover:bg-red-600 transition"
          disabled={isCurrentUser} 
        >
          <Trash2 className="w-4 h-4" /> Delete
        </button>
      </div>

      {/* Follow/Unfollow Button - only for other users */}
      {!isCurrentUser && (
        <button
          onClick={() => onFollowToggle(currentUserId, user.user_id, isFollowing)} 
          className={`mt-3 w-full text-sm py-2 rounded-xl transition font-semibold ${
            isFollowing 
              ? 'bg-gray-300 text-gray-800 hover:bg-gray-400' 
              : 'bg-green-500 text-white hover:bg-green-600 shadow-md shadow-green-500/30' // Follow state
          }`}
        >
          {isFollowing ? 'Unfollow' : 'Follow'}
        </button>
      )}
    </div>
  );
};

export default UserCard;
