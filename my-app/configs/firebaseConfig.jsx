// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore"; // Import Firestore

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: "ai-course-generator-ac2a3.firebaseapp.com",
  projectId: "ai-course-generator-ac2a3",
  storageBucket: "ai-course-generator-ac2a3.appspot.com",
  messagingSenderId: "32856821883",
  appId: "1:32856821883:web:2ef95510a76cc1c0a912de",
  measurementId: "G-M490YT1PKK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const storage = getStorage(app);

// Initialize Firestore
export const db = getFirestore(app); // Export Firestore
