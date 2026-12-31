import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

type SignInResponse = Awaited<ReturnType<typeof supabase.auth.signInWithPassword>>;
type GoogleSignInResponse = Awaited<ReturnType<typeof supabase.auth.signInWithOAuth>>;
type SignUpResponse = Awaited<ReturnType<typeof supabase.auth.signUp>>;
type SignOutResponse = Awaited<ReturnType<typeof supabase.auth.signOut>>;

type AuthContextValue = {
  session: Session | null;
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<SignInResponse>;
  signInWithGoogle: () => Promise<GoogleSignInResponse>;
  signUp: (email: string, password: string) => Promise<SignUpResponse>;
  signOut: () => Promise<SignOutResponse>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function getAuthRedirectUrl(): string {
  return new URL(import.meta.env.BASE_URL, window.location.origin).toString();
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return;
      setSession(nextSession);
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const signIn = useCallback((email: string, password: string) => {
    return supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
  }, []);

  const signInWithGoogle = useCallback(() => {
    return supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: getAuthRedirectUrl(),
      },
    });
  }, []);

  const signUp = useCallback((email: string, password: string) => {
    return supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: getAuthRedirectUrl(),
      },
    });
  }, []);

  const signOut = useCallback(() => supabase.auth.signOut({ scope: "local" }), []);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user: session?.user ?? null,
      loading,
      signIn,
      signInWithGoogle,
      signUp,
      signOut,
    }),
    [session, loading, signIn, signInWithGoogle, signUp, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/** Acceso a la sesión actual y a las operaciones de autenticación del proyecto. */
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe utilizarse dentro de <AuthProvider>.");
  }
  return context;
}
