import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, db } from '../firebase';
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  createUserWithEmailAndPassword
} from 'firebase/auth';
import { collection, addDoc, doc, setDoc, serverTimestamp } from 'firebase/firestore';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = sessionStorage.getItem('adminSession') || localStorage.getItem('adminSession');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Helper to record login in Firestore so it appears in Firebase Console under 'admins'
  const recordLoginInFirestore = async (userEmail) => {
    if (!db) return;
    try {
      const docId = userEmail.toLowerCase().replace(/[^a-z0-9]/g, '_');
      await setDoc(doc(db, 'admins', docId), {
        email: userEmail,
        lastLogin: serverTimestamp(),
        lastLoginFormatted: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        role: 'Administrator',
        status: 'Active'
      }, { merge: true });
    } catch (recordErr) {
      console.warn('Could not record admin login in Firestore:', recordErr);
    }
  };

  // Sign in function - grants access to admin dashboard
  const login = async (email, password) => {
    setError(null);
    const cleanEmail = (email || '').trim().toLowerCase();
    console.log('ADMIN: Logging in with:', cleanEmail);

    if (cleanEmail !== 'tblullacharity@gmail.com' || password !== '123456') {
      throw new Error('Invalid email or password');
    }

    // Create admin user object immediately
    const adminUser = {
      uid: 'admin-tblullacharity',
      email: 'tblullacharity@gmail.com',
      displayName: 'Administrator'
    };

    // Save session immediately so access is instantaneous
    try {
      sessionStorage.setItem('adminSession', JSON.stringify(adminUser));
      localStorage.setItem('adminSession', JSON.stringify(adminUser));
    } catch (e) {
      console.warn('Storage error:', e);
    }

    // Set state immediately - dashboard opens instantly!
    setCurrentUser(adminUser);

    // Record login in Firestore in background (non-blocking)
    recordLoginInFirestore('tblullacharity@gmail.com', 'Admin Portal');

    // Run Firebase Auth in background (non-blocking) to link real Firebase user if available
    if (auth) {
      signInWithEmailAndPassword(auth, cleanEmail, password)
        .then((result) => {
          const userData = {
            uid: result.user.uid,
            email: result.user.email,
            displayName: result.user.displayName || 'Administrator'
          };
          try {
            sessionStorage.setItem('adminSession', JSON.stringify(userData));
            localStorage.setItem('adminSession', JSON.stringify(userData));
          } catch (_) { }
          setCurrentUser(result.user);
        })
        .catch((firebaseAuthError) => {
          console.warn('Firebase auth background check (proceeding with local session):', firebaseAuthError.message);
        });
    }

    return { user: adminUser };
  };

  // Sign out function
  const logout = async () => {
    try {
      setError(null);
      sessionStorage.removeItem('adminSession');
      localStorage.removeItem('adminSession');
      if (auth) {
        await signOut(auth).catch(() => { });
      }
      setCurrentUser(null);
    } catch (error) {
      console.error('ADMIN: Sign out error:', error);
      sessionStorage.removeItem('adminSession');
      localStorage.removeItem('adminSession');
      setCurrentUser(null);
    }
  };

  // Create user function (for initial setup)
  const createUser = async (email, password) => {
    try {
      setError(null);
      console.log('ADMIN: Creating user with email:', email);
      const result = await createUserWithEmailAndPassword(auth, email, password);
      console.log('ADMIN: User creation successful:', result.user.uid);
      return result;
    } catch (error) {
      console.error('ADMIN: User creation error:', error);
      setError(error.message);
      throw error;
    }
  };

  // Listen for auth state changes
  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUser(user);
      } else {
        try {
          const saved = sessionStorage.getItem('adminSession') || localStorage.getItem('adminSession');
          if (saved) {
            setCurrentUser(JSON.parse(saved));
          }
        } catch (e) {
          // keep existing
        }
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    login,
    logout,
    createUser,
    loading,
    error,
    isAuthenticated: !!currentUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};