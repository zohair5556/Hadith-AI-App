import { initializeApp, getApps, getApp, FirebaseOptions } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig: FirebaseOptions = {
  "projectId": "studio-8917229059-3f67e",
  "appId": "1:157304020716:web:137c1ddb4b7f674f3acfc9",
  "apiKey": "AIzaSyBoO8yMk7_pi-3mjJnpNixmxdUB07P-u-s",
  "authDomain": "studio-8917229059-3f67e.firebaseapp.com",
  "measurementId": "",
  "storageBucket": "studio-8917229059-3f67e.appspot.com",
  "messagingSenderId": "157304020716"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
