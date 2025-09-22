import { initializeApp, getApps, getApp, FirebaseOptions } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';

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


if (process.env.NODE_ENV === 'development' && typeof window !== 'undefined') {
    // Check if emulators are running by fetching their config
    fetch('http://127.0.0.1:9099').then(res => {
      if (res.ok && !(auth as any)._isInitialized) {
        console.log("Connecting to Firebase Auth emulator");
        connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
      }
    }).catch(() => {/* Emulator not running */});

    fetch('http://127.0.0.1:8080').then(res => {
         if (res.ok && !(db as any)._isInitialized) {
            console.log("Connecting to Firestore emulator");
            connectFirestoreEmulator(db, '127.0.0.1', 8080);
         }
    }).catch(() => {/* Emulator not running */});
}


export { app, auth, db };
