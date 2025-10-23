import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
const firebaseConfig = {
  apiKey: 'AIzaSyD7y7ZFSX-AcW4vIC6RHwv4JytSiaiXnn0',
  authDomain: 'auth-itegration-6dfcc.firebaseapp.com',
  projectId: 'auth-itegration-6dfcc',
  storageBucket: 'auth-itegration-6dfcc.firebasestorage.app',
  messagingSenderId: '1054348162379',
  appId: '1:1054348162379:web:2a998f184abb950aa4e4ce',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
