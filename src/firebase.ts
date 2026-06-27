import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Replace these values with your actual Firebase project config
// Go to: Firebase Console → community-hero-138d3 → Project Settings → Your apps → SDK setup
const firebaseConfig = {
  apiKey: "AIzaSyB5BH07WXa6rynnUEpXwSUDLKfDofiZ5NY",
  authDomain: "community-hero-138d3.firebaseapp.com",
  projectId: "community-hero-138d3",
  storageBucket: "community-hero-138d3.firebasestorage.app",
  messagingSenderId: "297180330333",
  appId: "1:297180330333:web:1e13f8cad8f436099650b4",
  measurementId: "G-XJEL0XPWDE"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
