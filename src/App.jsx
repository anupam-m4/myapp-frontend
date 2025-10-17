

import React, { useState, useEffect } from "react";
import axios from "axios";
import { format } from "date-fns";

import AppHeader from './Components/AppHeader';
import UserDashboard from './Components/UserDashboard';
import UserForm from './Components/UserForm';
import EditUserContainer from './Components/EditUserContainer';
import ConfirmationModal from './Components/ConfirmationModal';

import { initializeApp } from 'firebase/app';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { getFirestore } from 'firebase/firestore'; 
import { getAuth, signInWithCustomToken, signInAnonymously } from 'firebase/auth';

let app = null;
let storage = null;
let auth = null;
let db = null;


let currentUserId = 1; 

try {
  const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : {};
  const initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;
  
  if (firebaseConfig.projectId) {
    app = initializeApp(firebaseConfig);
    storage = getStorage(app);
    auth = getAuth(app);
    db = getFirestore(app);

    (async () => {
      try {
        
        if (initialAuthToken) {
          await signInWithCustomToken(auth, initialAuthToken);
        } else {
          await signInAnonymously(auth);
        }
        
      } catch (e) {
        console.error("Firebase Auth Error:", e);
      }
    })();
  }
} catch (e) {
  console.error("Failed to initialize Firebase:", e);
}

// const API_URL = "http://localhost:5000/users";
const API_URL = "https://myapp-backend-production-fad5.up.railway.app/users";

export const initialFormState = {
  first_name: "", last_name: "", email: "", phone: "", date_of_birth: "", photo_file: null,
};

export const uploadImageToFirebase = async (file) => {
  if (!storage) {
    console.error("Firebase Storage not initialized.");
    return `https://placehold.co/150/ff0000/ffffff?text=Upload_Failed`; 
  }
  
  const authUserId = auth.currentUser?.uid || 'demo-user-1';
  const storageRef = ref(storage, `${authUserId}/user_photos/${Date.now()}_${file.name}`);
  await uploadBytes(storageRef, file);
  const downloadURL = await getDownloadURL(storageRef);
  return downloadURL;
};


function App() {
  const [view, setView] = useState("dashboard");
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(initialFormState);
  const [currentEditUser, setCurrentEditUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [modal, setModal] = useState({ visible: false, message: "", onConfirm: null });
  const [theme, setTheme] = useState(
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches 
      ? 'dark' 
      : 'light'
  ); 

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const fetchUsers = async () => {
    setIsLoading(true);
    setError("");
    try {
      const response = await axios.get(API_URL);
      setUsers(response.data);
    } catch (err) {
      setError("Could not fetch user data. Ensure backend (port 5000) is running. " + (err.response?.statusText || ""));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      let photo_url = "https://placehold.co/150/0000FF/FFFFFF?text=New+User";
      if (form.photo_file) {
        photo_url = await uploadImageToFirebase(form.photo_file);
      }

      const newUser = { 
        ...form, 
        photo_url,
        date_of_birth: form.date_of_birth || null, 
        photo_file: undefined 
      }; 
      
      await axios.post(API_URL, newUser);

      setForm(initialFormState);
      setView("dashboard");
      fetchUsers();
    } catch (err) {
      console.error('Create Error:', err.response?.data || err);
      setError(err.response?.data?.error || "Failed to create user. Check console for details.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = (userId) => {
    setModal({
      visible: true,
      message: "Are you sure you want to delete this user? This cannot be undone.",
      onConfirm: async () => {
        try {
          await axios.delete(`${API_URL}/${userId}`);
          fetchUsers();
        } catch {
          setError("Failed to delete user.");
        } finally {
          setModal({ visible: false, message: "", onConfirm: null });
        }
      },
      onCancel: () => setModal({ visible: false, message: "", onConfirm: null })
    });
  };

 const handleFollowToggle = async (followerId, followedId, isFollowing) => {
  if (followerId === followedId) return setError("Cannot follow yourself!");
  
  setIsLoading(true);
  try {
    if (isFollowing) {
      await axios.delete(`${API_URL}/${followerId}/follow/${followedId}`);
    } else {
      await axios.post(`${API_URL}/${followerId}/follow/${followedId}`);
    }

    setUsers(prevUsers => prevUsers.map(user => {
      if (user.user_id === followedId) {
        const updatedFollowers = isFollowing
          ? user.followers_list.filter(f => f.user_id !== followerId)
          : [...(user.followers_list || []), { user_id: followerId }];

        return {
          ...user,
          followers_list: updatedFollowers,
          followers_count: updatedFollowers.length
        };
      }
      if (user.user_id === followerId) {
        const updatedFollowing = isFollowing
          ? user.following_list.filter(f => f.user_id !== followedId)
          : [...(user.following_list || []), { user_id: followedId }];

        return {
          ...user,
          following_list: updatedFollowing,
          following_count: updatedFollowing.length
        };
      }
      return user;
    }));
  } catch (e) {
    console.error(e);
    setError("Follow/unfollow failed. Check API response.");
  } finally {
    setIsLoading(false);
  }
};


  const navigateToEdit = async (userId) => {
    setIsLoading(true);
    setError("");
    try {
      const response = await axios.get(`${API_URL}/${userId}`);
      const data = response.data;
      
      let dob = "";
      if (data.date_of_birth) {
        try {
          dob = format(new Date(data.date_of_birth), "yyyy-MM-dd"); 
        } catch {
          dob = "";
        }
      }
      setCurrentEditUser(data);
      setForm({ 
        first_name: data.first_name,
        last_name: data.last_name,
        email: data.email,
        phone: data.phone || '',
        date_of_birth: dob,
        photo_file: null 
      }); 
      setView("edit");
    } catch {
      setError("Failed to load user for editing. Is the backend running?");
      setView("dashboard");
    } finally {
      setIsLoading(false);
    }
  };
    
  let mainContent;
  switch (view) {
    case 'dashboard':
      mainContent = (
        <UserDashboard
            users={users}
            isLoading={isLoading}
            error={error}
            theme={theme}
            fetchUsers={fetchUsers}
            setView={setView}
            setForm={setForm}
            setError={setError}
            handleDelete={handleDelete}
            navigateToEdit={navigateToEdit}
            handleFollowToggle={handleFollowToggle}
            currentUserId={currentUserId}
        />
      );
      break;
    case 'create':
      mainContent = (
        <UserForm
          title="Create New User"
          form={form}
          setForm={setForm}
          handleSubmit={handleCreateSubmit}
          onCancel={() => { setView("dashboard"); setError(''); }}
          isLoading={isLoading}
          error={error}
          theme={theme}
        />
      );
      break;
    case 'edit':
        mainContent = (
          <EditUserContainer
            user={currentEditUser}
            form={form}
            setForm={setForm}
            onFinish={() => { setView('dashboard'); fetchUsers(); }}
            onCancel={() => { setView('dashboard'); setError(''); }}
            allUsers={users}
            theme={theme}
            onError={setError}
            currentUserId={currentUserId} 
          />
        );
        break;
    default:
        mainContent = <div className="text-center p-8 text-red-500">Error: Invalid View</div>;
  }
  
  const appContainerClasses = `min-h-screen font-sans transition-colors duration-500 ${
    theme === 'light' ? 'bg-gray-100 text-gray-800' : 'bg-gray-900 text-gray-100'
  }`;

  return (
    <div className={appContainerClasses}>
      <AppHeader theme={theme} toggleTheme={toggleTheme} />
      <main className="max-w-7xl mx-auto">
        {mainContent}
        <ConfirmationModal
          visible={modal.visible}
          message={modal.message}
          onConfirm={modal.onConfirm}
          onCancel={() => setModal({ visible: false })}
          theme={theme}
        />
      </main>
    </div>
  );
}

export default App;