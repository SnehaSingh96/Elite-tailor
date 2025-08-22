import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyANZxeQs3zg7zuJiiH72Whuqrk2mrIbRaY",
  authDomain: "elite-tailor-v2.firebaseapp.com",
  projectId: "elite-tailor-v2",
  storageBucket: "elite-tailor-v2.firebasestorage.app",
  messagingSenderId: "52825495578",
  appId: "1:52825495578:web:f1995ddae48c48c29dd9a3",
  measurementId: "G-6GGDX4QKZK"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app); 