// Environment check
export const isDevelopment = process.env.REACT_APP_DEV_MODE === 'true';
export const isDebug = process.env.REACT_APP_DEBUG === 'true';

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBEvM5R_8zOdNe3zz7KY_GueRGjI23eo5A",
  authDomain: "tickets-4d8c7.firebaseapp.com",
  projectId: "tickets-4d8c7",
  storageBucket: "tickets-4d8c7.firebasestorage.app",
  messagingSenderId: "1010293304372",
  appId: "1:1010293304372:web:edb97ed01a4a3e9598ae61",
  measurementId: "G-YSRR57WE8G"
};
// Validate config
export const isConfigValid = () => {
  return !!(
    process.env.REACT_APP_FIREBASE_API_KEY &&
    process.env.REACT_APP_FIREBASE_AUTH_DOMAIN &&
    process.env.REACT_APP_FIREBASE_PROJECT_ID
  );
};
