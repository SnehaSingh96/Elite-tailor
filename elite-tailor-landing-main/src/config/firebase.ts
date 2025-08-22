import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
import { getAuth, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyANZxeQs3zg7zuJiiH72Whuqrk2mrIbRaY",
  authDomain: "elite-tailor-v2.firebaseapp.com",
  projectId: "elite-tailor-v2",
  storageBucket: "elite-tailor-v2.firebasestorage.app",
  messagingSenderId: "52825495578",
  appId: "1:52825495578:web:f1995ddae48c48c29dd9a3",
  measurementId: "G-6GGDX4QKZK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

// Enable local persistence
setPersistence(auth, browserLocalPersistence);

export { app, analytics, auth, db }; 