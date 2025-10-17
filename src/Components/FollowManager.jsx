import React, { useState, useEffect } from 'react'; 
import axios from 'axios';
import { Zap } from 'lucide-react';

const API_URL = "http://localhost:5000/users";

const FollowManager = ({ user, allUsers, onFinish, onError, theme }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const currentFollowerId = 1;

    const allOtherUsers = allUsers.filter(u => u.user_id !== user.user_id && u.user_id !== currentFollowerId);
    
    const actionUser = allUsers.find(u => u.user_id === currentFollowerId);
    
    const followingIds = actionUser?.following_list?.map(f => f.user_id) || [];
    
    const handleFollowToggle = async (followedId, isFollowing) => {
        setIsSubmitting(true);
        onError(''); 
        try {
            if (isFollowing) {
                await axios.delete(`${API_URL}/${currentFollowerId}/follow/${followedId}`);
            } else {
                await axios.post(`${API_URL}/${currentFollowerId}/follow/${followedId}`);
            }
            onFinish(); 
        } catch (err) {
            console.error("Follow/Unfollow Error:", err);
            onError(`Failed to modify follow list. Check API response.`);
        } finally {
            setIsSubmitting(false);
        }
    };

    const followListClasses = `p-6 rounded-2xl border ${
        theme === 'light' ? 'bg-gray-50 border-gray-200' : 'bg-gray-700 border-gray-600'
    }`;
    const listItemClasses = `flex items-center justify-between p-3 rounded-xl shadow-sm ${
        theme === 'light' ? 'bg-white' : 'bg-gray-800'
    }`;
    
    return (
        <div className={followListClasses}>
            <h3 className={`text-xl font-bold mb-4 border-b pb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-700'} border-gray-600`}>
                <Zap className="w-5 h-5 mr-1 inline text-yellow-500" /> Manage Following (as User {currentFollowerId})
            </h3>
            
            <ul className="space-y-3 max-h-96 overflow-y-auto pr-2">
                {allOtherUsers.map((otherUser) => {
                    const isCurrentlyFollowing = followingIds.includes(otherUser.user_id);
                    return (
                        <li key={otherUser.user_id} className={listItemClasses}>
                            <span className={`text-base font-medium ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>
                                {otherUser.first_name} {otherUser.last_name}
                            </span>
                            <button
                                onClick={() => handleFollowToggle(otherUser.user_id, isCurrentlyFollowing)}
                                className={`px-4 py-1.5 text-xs rounded-full transition font-semibold disabled:opacity-50 ${
                                    isCurrentlyFollowing
                                        ? 'bg-red-500 text-white hover:bg-red-600'
                                        : 'bg-green-500 text-white hover:bg-green-600'
                                    }`}
                                disabled={isSubmitting}
                            >
                                {isCurrentlyFollowing ? 'Unfollow' : 'Follow'}
                            </button>
                        </li>
                    );
                })}
                {allOtherUsers.length === 0 && <p className="text-sm text-gray-500 mt-4">No other users to manage.</p>}
            </ul>
        </div>
    );
};

export default FollowManager;
