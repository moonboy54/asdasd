// src/firebase/config.ts
import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

// Твой конфиг из Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyAujS43p05N00VmXlmza2VJnH_ivPCD6_c",
  authDomain: "weather-app-react-c2ba4.firebaseapp.com",
  projectId: "weather-app-react-c2ba4",
  storageBucket: "weather-app-react-c2ba4.firebasestorage.app",
  messagingSenderId: "1024478430883",
  appId: "1:1024478430883:web:3b91e786662cd7eaf72116",
  measurementId: "G-X1F8TMJGVH"
};

// Инициализация Firebase
const app = initializeApp(firebaseConfig);

// Экспорт базы данных
export const database = getDatabase(app);