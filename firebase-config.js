// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAMo44-noxprRGeCrFD0KiGWQ6kMzx60jE",
  authDomain: "cheema-7a0dc.firebaseapp.com",
  databaseURL: "https://cheema-7a0dc-default-rtdb.firebaseio.com",
  projectId: "cheema-7a0dc",
  storageBucket: "cheema-7a0dc.firebasestorage.app",
  messagingSenderId: "352989551006",
  appId: "1:352989551006:web:dcc9860421234437af1e8f",
  measurementId: "G-R3M2XEEBW8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };