import React, { useState, useEffect } from "react";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ShieldCheck,
  AlertCircle,
  Loader2,
  ArrowLeft,
  X,
  ExternalLink,
  LogOut,
  CheckCircle2,
} from "lucide-react";
import { auth, db } from "@/lib/firebase";
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
} from "firebase/auth";
import { collection, addDoc, doc, setDoc, serverTimestamp } from "firebase/firestore";

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordReadOnly, setPasswordReadOnly] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Monitor auth state
  useEffect(() => {
    if (!auth) return;
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setError(null);
      setSuccess(null);
      setEmail("");
      setPassword("");
      setPasswordReadOnly(true);
      const timer = setTimeout(() => {
        setEmail("");
        setPassword("");
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const getAdminUrl = () => {
    if (
      typeof window !== "undefined" &&
      (window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1")
    ) {
      return "http://localhost:3000/admin";
    }
    if (typeof window !== "undefined" && window.location.origin) {
      return `${window.location.origin}/admin/`;
    }
    return "https://lullacharity.org/admin/";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) {
      setError("Please enter your email address.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }

    if (cleanEmail !== "tblullacharity@gmail.com" || password !== "123456") {
      setError("Invalid email or password. Only authorized administrators may sign in.");
      return;
    }

    setLoading(true);
    try {
      // Background non-blocking auth & audit logging
      if (auth) {
        signInWithEmailAndPassword(auth, cleanEmail, password).catch((e) => {
          console.warn("Client Firebase auth background check:", e.message);
        });
      }

      if (db) {
        const docId = cleanEmail.toLowerCase().replace(/[^a-z0-9]/g, "_");
        setDoc(
          doc(db, "admins", docId),
          {
            email: cleanEmail,
            lastLogin: serverTimestamp(),
            lastLoginFormatted: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
            role: "Administrator",
            status: "Active",
          },
          { merge: true }
        ).catch((dbErr) => {
          console.warn("Could not record login in Firestore:", dbErr);
        });
      }

      setSuccess("Authentication successful! Redirecting to Admin Portal...");

      const adminUrl = getAdminUrl();
      const authPayload = btoa(JSON.stringify({ email: cleanEmail, ts: Date.now() }));
      const targetUrl = `${adminUrl}#auth=${authPayload}`;
      
      // Instant transition
      window.location.href = targetUrl;
      onClose();
      setLoading(false);
    } catch (err: any) {
      console.error("Admin Login Error:", err);
      let message = "Invalid email or password. Please verify your credentials.";

      if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password" || err.code === "auth/invalid-credential") {
        message = "Invalid email or password. Only authorized administrators may sign in.";
      } else if (err.code === "auth/invalid-email") {
        message = "Please enter a valid email address format.";
      } else if (err.code === "auth/too-many-requests") {
        message = "Access temporarily disabled due to too many failed attempts. Try again later.";
      } else if (err.code === "auth/user-disabled") {
        message = "This administrator account has been disabled.";
      } else if (err.code === "auth/network-request-failed") {
        message = "Network error. Please check your internet connection.";
      }

      setError(message);
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
      setSuccess("Signed out successfully.");
      setEmail("");
      setPassword("");
    } catch (err: any) {
      setError("Failed to sign out. Please try again.");
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-login-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 transform transition-all duration-300 scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Brand Gradient */}
        <div className="relative bg-gradient-to-r from-primary via-primary/95 to-primary/90 text-white p-6 sm:p-7 overflow-hidden">
          {/* Subtle Decorative Aura */}
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-hope/20 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-trust/20 rounded-full blur-2xl pointer-events-none" />

          <div className="relative flex items-start justify-between">
            <div className="space-y-1">
              <h2
                id="admin-login-title"
                className="text-2xl font-bold tracking-tight text-white"
              >
                Admin Portal
              </h2>
              <p className="text-xs sm:text-sm text-white/70">
                T. B. Lulla Charitable Foundation
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="p-2 rounded-full text-white/70 hover:text-white hover:bg-white/15 transition-colors focus:outline-none focus:ring-2 focus:ring-white/30"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7">
          {currentUser ? (
            /* Logged In State */
            <div className="space-y-5 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Welcome, Administrator
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Signed in as{" "}
                  <span className="font-medium text-primary">
                    {currentUser.email}
                  </span>
                </p>
              </div>

              <div className="pt-2 space-y-3">
                <a
                  href={getAdminUrl()}
                  className="w-full py-3 px-4 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <span>Open Admin Portal</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="w-full py-2.5 px-4 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 font-medium transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4 text-gray-500" />
                  <span>Sign Out</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full pt-2 text-sm text-gray-500 hover:text-primary transition-colors flex items-center justify-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Website</span>
                </button>
              </div>
            </div>
          ) : (
            /* Login Form */
            <form onSubmit={handleSubmit} className="space-y-4" autoComplete="off">
              {/* Dummy hidden inputs to trap aggressive browser autofill */}
              <input type="text" style={{ display: "none" }} tabIndex={-1} aria-hidden="true" readOnly />
              <input type="password" style={{ display: "none" }} tabIndex={-1} aria-hidden="true" readOnly />

              {/* Error Alert */}
              {error && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-start gap-2.5 animate-in fade-in"
                >
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-red-500" />
                  <span className="leading-relaxed">{error}</span>
                </div>
              )}

              {/* Success Alert */}
              {success && (
                <div
                  role="status"
                  className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-start gap-2.5 animate-in fade-in"
                >
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-600" />
                  <span className="leading-relaxed">{success}</span>
                </div>
              )}

              {/* Email Address Field */}
              <div className="space-y-1.5">
                <label
                  htmlFor="custom-admin-email"
                  className="block text-xs font-semibold text-gray-700 tracking-wide"
                >
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    id="custom-admin-email"
                    name="tblulla_admin_login_email"
                    type="email"
                    autoComplete="off"
                    autoCapitalize="none"
                    spellCheck="false"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 text-sm placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all duration-200"
                  />
                </div>
              </div>

              {/* Password Field with Show/Hide */}
              <div className="space-y-1.5">
                <label
                  htmlFor="custom-admin-password"
                  className="block text-xs font-semibold text-gray-700 tracking-wide"
                >
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    id="custom-admin-password"
                    name="tblulla_admin_login_password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="off"
                    data-lpignore="true"
                    data-1p-ignore="true"
                    readOnly={passwordReadOnly}
                    onFocus={() => setPasswordReadOnly(false)}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 text-sm placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all duration-200"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-4 rounded-xl bg-primary hover:bg-primary/95 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Authenticating...</span>
                    </>
                  ) : (
                    <span>Log In to Admin Portal</span>
                  )}
                </button>
              </div>

              {/* Back to Website Option */}
              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-gray-500 hover:text-primary transition-colors duration-200 p-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Website</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
