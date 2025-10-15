import React, { createContext, useState, useEffect, useContext } from 'react';
import { AppContext } from './AppContext';
import { auth, db } from '../firebaseConfig';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { AuthContext } from './AuthContext';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch user Firestore data
  const fetchUserData = async () => {
    if (!user) return;
    try {
      const docRef = doc(db, 'users', user.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setUserData(docSnap.data());
      } else {
        setUserData(null);
      }
    } catch (err) {
      console.error('Fetch user data error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, [user]);

  // Update user data in Firestore
  const updateUserData = async (updates) => {
    if (!user) return;
    try {
      await setDoc(doc(db, 'users', user.uid), {
        ...userData,
        ...updates,
        updatedAt: serverTimestamp(),
      });
      setUserData({ ...userData, ...updates });
    } catch (err) {
      console.error('Update user data error:', err);
    }
  };

  return (
    <AppContext.Provider value={{ userData, setUserData, updateUserData, loading }}>
      {children}
    </AppContext.Provider>
  );
};
