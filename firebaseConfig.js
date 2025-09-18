// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // ✅ Add this

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCI8t4801gXbShFK49IYip8DKUZgJH6qUM",
  authDomain: "my-goals-d5667.firebaseapp.com",
  projectId: "my-goals-d5667",
  storageBucket: "my-goals-d5667.appspot.com", // ✅ fix: should be .appspot.com not .firebasestorage.app
  messagingSenderId: "841958512843",
  appId: "1:841958512843:web:23f47e42c7c999c63e234e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Firestore
const db = getFirestore(app);

export { db };
