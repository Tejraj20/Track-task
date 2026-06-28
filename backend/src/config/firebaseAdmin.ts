import admin from "firebase-admin";
import fs from "fs";
import path from "path";

let initialized = false;

export function getFirebaseAdmin() {
  if (!initialized) {
    try {
      // Try to read config from the root directory
      const configPath = path.join(process.cwd(), "firebase-applet-config.json");
      let projectId = process.env.FIREBASE_PROJECT_ID;
      
      if (!projectId && fs.existsSync(configPath)) {
        const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
        projectId = config.projectId;
      }
      
      if (!projectId) {
        console.warn("FIREBASE_PROJECT_ID not found, defaulting admin initialize");
        admin.initializeApp();
      } else {
        admin.initializeApp({
          projectId: projectId,
        });
      }
      initialized = true;
      console.log("Firebase Admin successfully initialized with Project ID:", projectId);
    } catch (error) {
      console.error("Error initializing Firebase Admin SDK:", error);
      // Fallback
      try {
        admin.initializeApp();
        initialized = true;
      } catch (fallbackError) {
        console.error("Critical: Failed to initialize Firebase Admin fallback:", fallbackError);
      }
    }
  }
  return admin;
}
