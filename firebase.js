// firebase.js

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCujo59YJjd6EheyhyAiviAGYDGdmJ-MzQ",
  authDomain: "movie-admin-884dd.firebaseapp.com",
  projectId: "movie-admin-884dd",
  storageBucket: "movie-admin-884dd.firebasestorage.app",
  messagingSenderId: "68037060928",
  appId: "1:68037060928:web:afb886194fc9a6265172a5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth and export it
const auth = getAuth(app);
export default auth;
