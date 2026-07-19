import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { auth } from "../firebase";
import { setUser, setAuthError } from "../store/slices/authSlice";

/**
 * useAuth — the single place in the app that talks to Firebase Auth.
 *
 * Sign Up and Log In screens both consume this hook instead of calling
 * Firebase directly. It keeps a live subscription to Firebase's auth
 * state (so refreshing the page doesn't lose the session), mirrors that
 * state into Redux so the rest of the app (e.g. the withAuth HOC) can
 * read it without importing Firebase, and exposes a small, predictable
 * API: { user, signUp, logIn, logOut, loading, error }.
 */
export function useAuth() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const authStatus = useSelector((state) => state.auth.status);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Keep Redux in sync with Firebase's own session state on mount.
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      dispatch(
        setUser(
          firebaseUser
            ? { uid: firebaseUser.uid, email: firebaseUser.email }
            : null
        )
      );
    });
    return unsubscribe;
  }, [dispatch]);

  const signUp = useCallback(
    async (email, password) => {
      setLoading(true);
      setError(null);
      try {
        await createUserWithEmailAndPassword(auth, email, password);
        // Per spec: after a successful sign up we do NOT keep the user
        // signed in on this screen — sign them out so the app lands on
        // the Login screen and asks them to log in explicitly.
        await signOut(auth);
        return true;
      } catch (err) {
        const message = mapFirebaseError(err);
        setError(message);
        dispatch(setAuthError(message));
        return false;
      } finally {
        setLoading(false);
      }
    },
    [dispatch]
  );

  const logIn = useCallback(
    async (email, password) => {
      setLoading(true);
      setError(null);
      try {
        await signInWithEmailAndPassword(auth, email, password);
        return true;
      } catch (err) {
        const message = mapFirebaseError(err);
        setError(message);
        dispatch(setAuthError(message));
        return false;
      } finally {
        setLoading(false);
      }
    },
    [dispatch]
  );

  const logOut = useCallback(async () => {
    await signOut(auth);
  }, []);

  return {
    user,
    signUp,
    logIn,
    logOut,
    loading,
    error,
    initializing: authStatus === "loading",
  };
}

function mapFirebaseError(err) {
  const code = err?.code || "";
  if (code.includes("email-already-in-use")) return "An account with this email already exists.";
  if (code.includes("invalid-email")) return "Enter a valid email address.";
  if (code.includes("weak-password")) return "Password is too weak.";
  if (code.includes("user-not-found") || code.includes("wrong-password") || code.includes("invalid-credential"))
    return "Incorrect email or password.";
  if (code.includes("too-many-requests")) return "Too many attempts. Try again later.";
  return "Something went wrong. Please try again.";
}
