import React, { useState } from 'react';
import axios from 'axios';
import { Edit, Loader } from 'lucide-react';
import UserForm from './UserForm';
import FollowManager from './FollowManager';
import { uploadImageToFirebase } from '../App'; // Import the helper function from App.jsx

const API_URL = "http://localhost:5000/users";

const EditUserContainer = ({ 
    user, form, setForm, onFinish, onCancel, allUsers, theme, onError, currentUserId
}) => {
    const [isSaving, setIsSaving] = useState(false);
    const [editError, setEditError] = useState('');

    const handleProfileEditSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        setEditError('');

        try {
            let photo_url = user.photo_url;
            
            // 1. Upload new photo if one was selected
            if (form.photo_file) {
                // This is the function imported from App.jsx
                photo_url = await uploadImageToFirebase(form.photo_file); 
            }

            // 2. Prepare data for the API patch request
            const updatedData = {
                first_name: form.first_name,
                last_name: form.last_name,
                email: form.email,
                phone: form.phone || null,
                date_of_birth: form.date_of_birth,
                photo_url: photo_url, // Use the new or existing URL
            };

            // 3. Send the API request
            await axios.patch(`${API_URL}/${user.user_id}`, updatedData);
            onFinish(); // Go back to dashboard and refresh data
        } catch (err) {
            console.error('Update Error:', err.response?.data || err);
            const msg = err.response?.data?.error || 'Failed to update user profile.';
            setEditError(msg);
            onError(msg); // Send error back to App.jsx for global display if needed
        } finally {
            setIsSaving(false);
        }
    };

    if (!user) return (
        <div className="text-center py-8 text-indigo-500 font-semibold flex justify-center items-center">
            <Loader className="animate-spin mr-2" /> Loading edit form...
        </div>
    );

    return (
        <div className="my-10 p-6 md:p-8">
            <h2 className={`text-3xl font-extrabold mb-8 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
                <Edit className="w-7 h-7 mr-2 inline text-indigo-500" /> Edit User: {user.first_name} {user.last_name}
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Edit Form (2/3 width on large screens) */}
                <div className="lg:col-span-2">
                    <UserForm
                        title="Profile Details"
                        form={form}
                        setForm={setForm}
                        handleSubmit={handleProfileEditSubmit}
                        onCancel={onCancel}
                        isLoading={isSaving}
                        error={editError}
                        theme={theme}
                    />
                </div>
                
                {/* Follow Manager (1/3 width on large screens) */}
                <div className="lg:col-span-1">
                    <FollowManager
                        user={user}
                        allUsers={allUsers}
                        onFinish={onFinish}
                        onError={onError}
                        theme={theme}
                    />
                </div>
            </div>
        </div>
    );
};

export default EditUserContainer;
