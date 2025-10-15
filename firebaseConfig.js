// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { getDatabase } from "firebase/database";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAMFaUQu9Q3nan0qwKnxzGMHvCU3myQ6pg",
  authDomain: "mapromo.firebaseapp.com",
  projectId: "mapromo",
  storageBucket: "mapromo.firebasestorage.app",
  messagingSenderId: "634058928663",
  appId: "1:634058928663:web:4f8e1107457ad411f96252"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth with persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});

// Databases and storage
const db = getDatabase(app);
const firestore = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, firestore, storage };