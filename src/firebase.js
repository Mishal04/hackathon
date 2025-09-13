import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyBvF2Yu5_qESi7yDmDU9ui1L6aJfqhN2e8",
  authDomain: "mid-hackathon-bd975.firebaseapp.com",
  projectId: "mid-hackathon-bd975",
  storageBucket: "mid-hackathon-bd975.firebasestorage.app",
  messagingSenderId: "131968663461",
  appId: "1:131968663461:web:544080e9e897debab9f24c"
};
const app = initializeApp(firebaseConfig);

// Services export karna
export const auth = getAuth(app);
export const db = getFirestore(app);