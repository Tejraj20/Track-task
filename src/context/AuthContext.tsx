import React, { createContext, useContext, useEffect, useState } from "react";
import { 
  User, 
  signInWithPopup, 
  signOut as firebaseSignOut, 
  onAuthStateChanged 
} from "firebase/auth";
import { auth, googleProvider } from "../lib/firebase";
import axiosInstance from "../api/axiosInstance";
import { useToast } from "../components/common/Toast";

interface AuthContextType {
  user: User | null;
  mongoUser: any | null;
  loading: boolean;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [mongoUser, setMongoUser] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  const syncUserWithBackend = async (firebaseUser: User) => {
    try {
      const token = await firebaseUser.getIdToken(true);
      const response = await axiosInstance.post("/api/auth/sync", {}, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      if (response.data?.success) {
        setMongoUser(response.data.user);
      }
    } catch (err) {
      console.error("Failed to sync user with MongoDB:", err);
      // Fallback: fill basic info from firebase to avoid crashing
      setMongoUser({
        uid: firebaseUser.uid,
        name: firebaseUser.displayName || "Anonymous User",
        email: firebaseUser.email || "",
        photoUrl: firebaseUser.photoURL || "",
      });
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (firebaseUser) {
          setUser(firebaseUser);
          await syncUserWithBackend(firebaseUser);
        } else {
          setUser(null);
          setMongoUser(null);
        }
      } catch (err) {
        console.error("Auth state change handling error:", err);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const loginWithGoogle = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user) {
        setUser(result.user);
        await syncUserWithBackend(result.user);
        toast.success(`Welcome back, ${result.user.displayName || "User"}!`);
      }
    } catch (error: any) {
      console.error("Google login failed:", error);
      let errMsg = "Failed to sign in with Google.";
      if (error.code === "auth/popup-blocked") {
        errMsg = "Popup was blocked by your browser. Please enable popups for this site.";
      } else if (error.code === "auth/cancelled-popup-request") {
        errMsg = "Login process cancelled.";
      }
      toast.error(errMsg);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await firebaseSignOut(auth);
      setUser(null);
      setMongoUser(null);
      toast.success("You have been signed out.");
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Failed to sign out.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, mongoUser, loading, loginWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
