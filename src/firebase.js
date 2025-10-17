// firebase.js
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBJhlwstFhW1cMYKIet-P9Iv9zBgiWGQpU",
  authDomain: "user1-a05a4.firebaseapp.com",
  projectId: "user1-a05a4",
  storageBucket: "user1-a05a4.appspot.com",
  messagingSenderId: "522068614819",
  appId: "1:522068614819:web:239377dcc56dba213d2916",
  measurementId: "G-EX2SD5G341"
};

const app = initializeApp(FIREBASE_CONFIG);
const storage = getStorage(app);

export { app, storage };
