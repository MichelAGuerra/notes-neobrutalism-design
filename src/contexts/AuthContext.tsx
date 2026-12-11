import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { 
  auth, 
  db, 
  googleProvider,
  githubProvider,
  signInWithPopup, 
  fbSignOut, 
  sendSignInLinkToEmail, 
  isSignInWithEmailLink, 
  signInWithEmailLink,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
  handleFirestoreError,
  OperationType,
  testFirestoreConnection
} from '../lib/firebase';
import { UserProfile, UserPreferences, LanguageCode } from '../types';

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  isGuest: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithGithub: () => Promise<void>;
  signInWithEmail: (email: string, pass: string) => Promise<void>;
  signUpWithEmail: (email: string, pass: string, name: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  sendEmailLink: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
  continueAsGuest: () => void;
  updatePreferences: (prefs: Partial<UserPreferences>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isGuest, setIsGuest] = useState<boolean>(() => {
    return localStorage.getItem('notes_plus_guest_mode') === 'true';
  });

  // Check email link on mount
  useEffect(() => {
    if (isSignInWithEmailLink(auth, window.location.href)) {
      let email = window.localStorage.getItem('emailForSignIn');
      if (!email) {
        email = window.prompt('Please provide your email for confirmation:');
      }
      if (email) {
        signInWithEmailLink(auth, email, window.location.href)
          .then(() => {
            window.localStorage.removeItem('emailForSignIn');
            window.history.replaceState({}, document.title, window.location.pathname);
          })
          .catch((err) => console.error('Error signing in with email link:', err));
      }
    }
  }, []);

  // Sync Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        setIsGuest(false);
        localStorage.removeItem('notes_plus_guest_mode');
        testFirestoreConnection();

        // Load or initialize user profile in Firestore
        try {
          const userDocRef = doc(db, 'users', currentUser.uid);
          const snap = await getDoc(userDocRef);
          if (snap.exists()) {
            setProfile(snap.data() as UserProfile);
          } else {
            const initialPref: UserPreferences = {
              theme: 'cartoon-light',
              language: (localStorage.getItem('notes_plus_lang') as LanguageCode) || 'pt-BR',
              reducedMotion: false,
            };
            const newProfile: UserProfile = {
              uid: currentUser.uid,
              name: currentUser.displayName || 'Cartoon Doodler',
              email: currentUser.email || '',
              photoURL: currentUser.photoURL || undefined,
              preferences: initialPref,
              updatedAt: new Date().toISOString(),
            };
            await setDoc(userDocRef, newProfile);
            setProfile(newProfile);
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.GET, `users/${currentUser.uid}`);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.warn('Google Sign In failed:', (error as { code?: string })?.code || error);
      throw error;
    }
  };

  const signInWithGithub = async () => {
    try {
      await signInWithPopup(auth, githubProvider);
    } catch (error) {
      console.warn('GitHub Sign In failed:', (error as { code?: string })?.code || error);
      throw error;
    }
  };

  const signInWithEmail = async (email: string, pass: string) => {
    try {
      await signInWithEmailAndPassword(auth, email, pass);
    } catch (error) {
      console.warn('Email Sign In failed:', (error as { code?: string })?.code || error);
      throw error;
    }
  };

  const signUpWithEmail = async (email: string, pass: string, name: string) => {
    try {
      const res = await createUserWithEmailAndPassword(auth, email, pass);
      if (res.user && name) {
        await updateProfile(res.user, { displayName: name });
      }
    } catch (error) {
      console.warn('Email Sign Up failed:', (error as { code?: string })?.code || error);
      throw error;
    }
  };

  const resetPassword = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (error) {
      console.warn('Reset Password failed:', (error as { code?: string })?.code || error);
      throw error;
    }
  };

  const sendEmailLink = async (email: string) => {
    const actionCodeSettings = {
      url: window.location.href,
      handleCodeInApp: true,
    };
    await sendSignInLinkToEmail(auth, email, actionCodeSettings);
    window.localStorage.setItem('emailForSignIn', email);
  };

  const signOut = async () => {
    await fbSignOut(auth);
    setUser(null);
    setProfile(null);
    setIsGuest(false);
    localStorage.removeItem('notes_plus_guest_mode');
  };

  const continueAsGuest = () => {
    setIsGuest(true);
    localStorage.setItem('notes_plus_guest_mode', 'true');
  };

  const updatePreferences = async (newPrefs: Partial<UserPreferences>) => {
    if (newPrefs.language) {
      localStorage.setItem('notes_plus_lang', newPrefs.language);
    }
    if (newPrefs.reducedMotion !== undefined) {
      localStorage.setItem('notes_plus_reduced_motion', String(newPrefs.reducedMotion));
    }

    setProfile((prev) => {
      const base = prev || {
        uid: user?.uid || 'guest',
        name: user?.displayName || 'Cartoon Doodler',
        email: user?.email || '',
        preferences: {
          theme: 'cartoon-light',
          language: (localStorage.getItem('notes_plus_lang') as LanguageCode) || 'pt-BR',
          reducedMotion: localStorage.getItem('notes_plus_reduced_motion') === 'true',
        },
        updatedAt: new Date().toISOString(),
      };
      return {
        ...base,
        preferences: {
          ...base.preferences,
          ...newPrefs,
        },
        updatedAt: new Date().toISOString(),
      };
    });

    if (user) {
      try {
        const userDocRef = doc(db, 'users', user.uid);
        await setDoc(
          userDocRef,
          {
            preferences: newPrefs,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        );
      } catch (err) {
        console.warn('Could not sync preferences to Firestore right now:', err);
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        isGuest,
        signInWithGoogle,
        signInWithGithub,
        signInWithEmail,
        signUpWithEmail,
        resetPassword,
        sendEmailLink,
        signOut,
        continueAsGuest,
        updatePreferences,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
