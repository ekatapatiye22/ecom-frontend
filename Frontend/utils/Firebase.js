import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "buzzlebee123.firebaseapp.com",
  projectId: "buzzlebee123",
  storageBucket: "buzzlebee123.firebasestorage.app",
  messagingSenderId: "408451742009",
  appId: "1:408451742009:web:52ad62c194f9d02cf7d0e8"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };