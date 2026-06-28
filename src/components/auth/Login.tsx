import React, { useState } from "react";
import { motion } from "motion/react";
import { useAuth } from "../../context/AuthContext";
import { Sparkles, HelpCircle } from "lucide-react";

// Google Icon SVG
const GoogleIcon = () => (
  <svg className="w-5 h-5 mr-3.5" viewBox="0 0 24 24">
    <path
      fill="#EA4335"
      d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582l3.51-3.51C17.642 1.091 14.973 0 12 0 7.354 0 3.307 2.67 1.304 6.564l3.962 3.201z"
    />
    <path
      fill="#4285F4"
      d="M23.49 12.275c0-.818-.073-1.604-.21-2.364H12v4.51h6.46a5.523 5.523 0 0 1-2.4 3.627l3.77 2.923c2.203-2.03 3.66-5.02 3.66-8.696z"
    />
    <path
      fill="#FBBC05"
      d="M5.266 14.235A7.121 7.121 0 0 1 4.909 12c0-.79.13-1.554.357-2.265L1.304 6.534A11.956 11.956 0 0 0 0 12c0 1.996.49 3.877 1.34 5.545l3.926-3.31z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.955-1.077 7.94-2.915l-3.77-2.923c-1.047.7-2.384 1.12-4.17 1.12-3.21 0-5.914-2.164-6.882-5.073l-3.96 3.07C3.12 21.136 7.23 24 12 24z"
    />
  </svg>
);

// Slate Brand Logo
const SlateLogoLarge = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="3" width="18" height="18" rx="5" transform="rotate(-6 12 12)" fill="url(#loginSlateGradient)" stroke="#4F46E5" strokeWidth="2"/>
    <rect x="7" y="7" width="10" height="10" rx="2.5" transform="rotate(-6 12 12)" fill="#ffffff" opacity="0.2"/>
    <defs>
      <linearGradient id="loginSlateGradient" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
        <stop stopColor="#6366F1"/>
        <stop stopColor="#4F46E5"/>
      </linearGradient>
    </defs>
  </svg>
);

export const Login: React.FC = () => {
  const { loginWithGoogle } = useAuth();
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between p-6 bg-slate-950 text-slate-100 selection:bg-indigo-500/30 selection:text-white relative overflow-hidden">
      
      {/* Decorative Gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] -z-10" />

      {/* Top Header */}
      <div className="flex items-center justify-between max-w-5xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <span className="font-display font-black text-lg tracking-wider bg-gradient-to-r from-indigo-400 via-purple-300 to-indigo-400 bg-clip-text text-transparent">
            SLATE
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer">
          <HelpCircle className="w-4 h-4" />
          <span>Documentation</span>
        </div>
      </div>

      {/* Main Login Card Wrapper */}
      <div className="flex-1 flex flex-col items-center justify-center py-12">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full max-w-[420px] text-center"
        >
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <SlateLogoLarge />
          </div>

          {/* Heading */}
          <h2 className="text-3xl font-display font-extrabold tracking-tight text-white mb-2">
            Welcome to Slate
          </h2>
          <p className="text-slate-400 text-sm mb-8 font-medium">
            The hyper-focused workspace for high-performance engineering squads.
          </p>

          {/* Social Sign-in Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="p-8 rounded-2xl bg-[#0d1324] border border-white/[0.04] shadow-2xl relative"
          >
            {/* Glow line */}
            <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50" />

            {/* Login button */}
            <button
              onClick={handleLogin}
              disabled={isLoggingIn}
              className="w-full flex items-center justify-center px-4 py-3 rounded-xl bg-white text-slate-900 font-semibold text-sm hover:bg-slate-100 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed group cursor-pointer"
            >
              {isLoggingIn ? (
                <div className="flex items-center">
                  <div className="w-4 h-4 border-2 border-slate-900 border-t-transparent rounded-full animate-spin mr-3" />
                  <span>Signing in...</span>
                </div>
              ) : (
                <div className="flex items-center">
                  <GoogleIcon />
                  <span>Continue with Google</span>
                </div>
              )}
            </button>

            {/* Footer notice */}
            <p className="text-[11px] text-slate-500 mt-5 leading-normal">
              By continuing, you agree to Slate's Terms of Service and Privacy Policy. Secure authentication handled via Google OAuth.
            </p>
          </motion.div>

          {/* Feature Badges */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Durable Sync</span>
            </div>
            <div className="h-1 w-1 bg-slate-700 rounded-full" />
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Notion-grade UI</span>
            </div>
            <div className="h-1 w-1 bg-slate-700 rounded-full" />
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Instant Search</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer copyright */}
      <div className="max-w-5xl mx-auto w-full text-center py-2 border-t border-white/[0.02]">
        <p className="text-[11px] text-slate-600 font-medium">
          &copy; 2026 Slate Workspace Inc. All rights reserved.
        </p>
      </div>

    </div>
  );
};
