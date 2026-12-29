import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB5cPtYZXm5x9QZLLbugdxpNeXlqiFq3c0",
  authDomain: "fir-b6152.firebaseapp.com",
  projectId: "fir-b6152",
  storageBucket: "fir-b6152.firebasestorage.app",
  messagingSenderId: "550729116314",
  appId: "1:550729116314:web:d042ca1334e8bb17e20d23",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
