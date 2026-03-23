// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyA-9PqLH8e4UePYQkxIJUOw9WEuetNH-ow",
  authDomain: "irfanimodsofc.firebaseapp.com",
  databaseURL: "https://irfanimodsofc-default-rtdb.firebaseio.com",
  projectId: "irfanimodsofc",
  storageBucket: "irfanimodsofc.firebasestorage.app",
  messagingSenderId: "90904039606",
  appId: "1:90904039606:web:5f9052671c24ef32a05617",
  measurementId: "G-K2M6PRPJ8J"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };