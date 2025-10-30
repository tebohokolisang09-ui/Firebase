import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBqgiaJreFNbEEF1k3qOZQwQk1Dhe-kUVs",
  authDomain: "teboho-c89f2.firebaseapp.com",
  projectId: "teboho-c89f2",
  storageBucket: "teboho-c89f2.firebasestorage.app",
  messagingSenderId: "851878093871",
  appId: "1:851878093871:web:bcab23940d85eebcb1d2da",
  measurementId: "G-T1KBGM9QNG"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

export default db;