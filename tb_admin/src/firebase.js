// Import the functions you need from the SDKs you need
import { initializeApp, setLogLevel } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
import { getAuth, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBGbDf7Q5QAoBkZPy3KzxkXP7EzUIs44xc",
  authDomain: "kaschool-673ab.firebaseapp.com",
  databaseURL: "https://kaschool-673ab-default-rtdb.firebaseio.com",
  projectId: "kaschool-673ab",
  storageBucket: "kaschool-673ab.firebasestorage.app",
  messagingSenderId: "526193096752",
  appId: "1:526193096752:web:88ed360f9b1ccdc9b655f5",
  measurementId: "G-K5ZSF6D3KP"
};


// Guard against missing configuration to avoid runtime crashes
const hasConfig =
  firebaseConfig.apiKey &&
  firebaseConfig.authDomain &&
  firebaseConfig.projectId &&
  firebaseConfig.appId;

// Initialize Firebase
console.log('ADMIN: Initializing Firebase with config:', {
  apiKey: firebaseConfig.apiKey ? '***' : 'MISSING',
  authDomain: firebaseConfig.authDomain,
  projectId: firebaseConfig.projectId,
  storageBucket: firebaseConfig.storageBucket,
  appId: firebaseConfig.appId ? '***' : 'MISSING'
});

let auth = null;
let db = null;
let storage = null;
let analytics = null;

try {
  if (hasConfig) {
    console.log('ADMIN: Firebase config is valid, initializing app...');
    const app = initializeApp(firebaseConfig);
    console.log('ADMIN: Firebase app initialized successfully');
    
    if (process.env.NODE_ENV !== 'production') {
      try { setLogLevel('debug'); } catch (_) { /* noop */ }
    }
    
    console.log('ADMIN: Initializing Firebase services...');
    
    // Initialize Auth
    try {
      auth = getAuth(app);
      console.log('ADMIN: Auth initialized:', !!auth, typeof auth);
      setPersistence(auth, browserLocalPersistence)
        .then(() => {
          console.log('ADMIN: Auth persistence set to LOCAL');
        })
        .catch((pErr) => {
          console.warn('ADMIN: Failed to set auth persistence (continuing):', pErr?.message);
        });
    } catch (authError) {
      console.error('ADMIN: Auth initialization failed:', authError);
    }
    
    // Initialize Firestore
    try {
      db = getFirestore(app);
      console.log('ADMIN: Firestore initialized:', !!db, typeof db);
    } catch (firestoreError) {
      console.error('ADMIN: Firestore initialization failed:', firestoreError);
    }
    
    // Initialize Storage
    try {
      storage = getStorage(app);
      console.log('ADMIN: Storage initialized:', !!storage, typeof storage);
    } catch (storageError) {
      console.error('ADMIN: Storage initialization failed:', storageError);
    }
    
    // Initialize Analytics (optional)
    try {
      analytics = getAnalytics(app);
      console.log('ADMIN: Analytics initialized:', !!analytics);
    } catch (analyticsError) {
      console.warn('ADMIN: Analytics initialization failed (OK for localhost):', analyticsError.message);
    }
    
    console.log('ADMIN: Firebase initialization complete. Services:', {
      auth: !!auth,
      db: !!db,
      storage: !!storage,
      analytics: !!analytics
    });
  } else {
    console.error('ADMIN: Firebase config is missing required fields:', {
      hasApiKey: !!firebaseConfig.apiKey,
      hasAuthDomain: !!firebaseConfig.authDomain,
      hasProjectId: !!firebaseConfig.projectId,
      hasAppId: !!firebaseConfig.appId
    });
  }
} catch (e) {
  console.error('ADMIN: Failed to initialize Firebase:', e);
  console.error('ADMIN: Error details:', {
    message: e.message,
    code: e.code,
    stack: e.stack
  });
}

export { auth, db, storage, analytics };
