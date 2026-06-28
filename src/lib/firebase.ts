import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyABWKAErRSodD-PuSwCRpRwCWi9_e8eQ_Y",
  authDomain: "gen-lang-client-0303946527.firebaseapp.com",
  projectId: "gen-lang-client-0303946527",
  storageBucket: "gen-lang-client-0303946527.firebasestorage.app",
  messagingSenderId: "421307969683",
  appId: "1:421307969683:web:302b093be661a75c061d66",
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Standard google provider settings
googleProvider.setCustomParameters({
  prompt: "select_account",
});
