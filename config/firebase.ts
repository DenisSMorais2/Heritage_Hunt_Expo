// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC3kMpLDXwv40bxEZuZhOz4tj0_2HO-W3w",
  authDomain: "heritagehunte.firebaseapp.com",
  projectId: "heritagehunte",
  storageBucket: "heritagehunte.firebasestorage.app",
  messagingSenderId: "685069061756",
  appId: "1:685069061756:web:3a3c9247036c0b0a7283f9",
  measurementId: "G-NXWQ83JDSF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);