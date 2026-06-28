import { Request, Response, NextFunction } from "express";
import { getAuth } from "firebase-admin/auth";
import { getFirebaseAdmin } from "../config/firebaseAdmin.js";

export interface AuthenticatedRequest extends Request {
  user?: {
    uid: string;
    email: string;
    name: string;
    photoUrl?: string;
  };
}

export const requireAuth = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({ message: "Authorization token required" });
      return;
    }

    const token = authHeader.split(" ")[1];
    
    // Initialize admin if not already done to make sure default app is loaded
    getFirebaseAdmin();
    
    // Verify Firebase ID Token using modern getAuth()
    const decodedToken = await getAuth().verifyIdToken(token);
    
    if (!decodedToken) {
      res.status(401).json({ message: "Invalid or expired authorization token" });
      return;
    }

    // Prepare user details
    const uid = decodedToken.uid;
    const email = decodedToken.email || "";
    const name = decodedToken.name || "Anonymous User";
    const photoUrl = decodedToken.picture || "";

    // Attach to request
    req.user = {
      uid,
      email,
      name,
      photoUrl,
    };

    next();
  } catch (error: any) {
    console.error("Authentication middleware error:", error);
    res.status(401).json({ 
      message: "Authentication failed", 
      error: error.message || error 
    });
  }
};
