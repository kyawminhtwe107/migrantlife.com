import { FormEvent, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "../data/siteContent";
import { fadeUp } from "../lib/motion";
import { postJson } from "../lib/api";

const GOOGLE_LOGIN_URL = import.meta.env.VITE_GOOGLE_LOGIN_URL || "";
const APP_LOGIN_URL = import.meta.env.VITE_APP_LOGIN_URL || "";
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "";
const WEBSITE_AUTH_SESSION_KEY = "migrantlife_web_auth_session";

type AuthSession = {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
  roles: Array<{ id: string; name: string; displayName: string }>;
  permissionNames: string[];
};

function persistAuthSession(session: AuthSession) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(
    WEBSITE_AUTH_SESSION_KEY,
    JSON.stringify({
      ...session,
      savedAt: new Date().toISOString()
    })
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.48a5.54 5.54 0 0 1-2.4 3.64v3.02h3.88c2.27-2.09 3.56-5.18 3.56-8.69Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.95-2.9l-3.88-3.02c-1.07.72-2.44 1.15-4.07 1.15-3.12 0-5.77-2.1-6.72-4.92H1.28v3.12A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.31A7.2 7.2 0 0 1 4.91 12c0-.8.14-1.57.37-2.31V6.57H1.28A12 12 0 0 0 0 12c0 1.93.46 3.75 1.28 5.43l4-3.12Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.33.61 4.57 1.8l3.43-3.43C17.95 1.14 15.23 0 12 0A12 12 0 0 0 1.28 6.57l4 3.12c.95-2.82 3.6-4.92 6.72-4.92Z"
      />
    </svg>
  );
}

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [googleReady, setGoogleReady] = useState(false);

  const hasGoogleLogin = Boolean(GOOGLE_LOGIN_URL && GOOGLE_CLIENT_ID);
  const hasAppLogin = Boolean(APP_LOGIN_URL);
  const canSubmit = useMemo(() => email.trim().length > 0 && password.length > 0 && !loading, [email, loading, password]);

  useEffect(() => {
    if (!hasGoogleLogin) {
      return;
    }

    const existingScript = document.querySelector<HTMLScriptElement>('script[data-google-identity="true"]');

    if (existingScript && window.google?.accounts?.oauth2) {
      setGoogleReady(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.dataset.googleIdentity = "true";
    script.onload = () => setGoogleReady(true);
    script.onerror = () => setError("Unable to load Google sign-in. Please try again.");
    document.head.appendChild(script);

    return () => {
      script.onload = null;
      script.onerror = null;
    };
  }, [hasGoogleLogin]);

  const completeLogin = (session: AuthSession) => {
    persistAuthSession(session);
    setSuccess(`Signed in as ${session.user.email}`);
    setError(null);

    if (hasAppLogin) {
      window.setTimeout(() => {
        window.location.href = APP_LOGIN_URL;
      }, 800);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!canSubmit) {
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const session = await postJson<AuthSession>("/auth/login", {
        email: email.trim(),
        password
      });
      completeLogin(session);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    if (!hasGoogleLogin || !window.google?.accounts?.oauth2 || googleLoading) {
      return;
    }

    setGoogleLoading(true);
    setError(null);
    setSuccess(null);

    const tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: "openid email profile",
      callback: async (response) => {
        if (!response.access_token) {
          setGoogleLoading(false);
          setError("Google sign-in failed");
          return;
        }

        try {
          const session = await postJson<AuthSession>(GOOGLE_LOGIN_URL, {
            accessToken: response.access_token,
            nationality: "Myanmar"
          });
          completeLogin(session);
        } catch (googleError) {
          setError(googleError instanceof Error ? googleError.message : "Google sign-in failed");
        } finally {
          setGoogleLoading(false);
        }
      }
    });

    tokenClient.requestAccessToken({ prompt: "select_account" });
  };

  return (
    <div className="min-h-screen text-ink">
      <section className="relative overflow-hidden bg-hero-mesh">
        <div className="absolute left-[8%] top-24 h-40 w-40 rounded-full bg-sun/45 blur-3xl" />
        <div className="absolute bottom-10 right-[10%] h-52 w-52 rounded-full bg-tide/20 blur-3xl" />

        <div className="mx-auto max-w-7xl px-6 pb-16 pt-8 sm:px-8 lg:px-10">
          <SiteHeader login />

          <div className="mt-14 grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.55, delay: 0.04 }}
              className="max-w-2xl"
            >
              <div className="inline-flex rounded-full bg-white/85 px-4 py-2 text-sm font-semibold text-pine shadow-sm backdrop-blur">
                Secure account access
              </div>
              <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-6xl">
                Sign in to continue your Migrant Life account.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-ink/72">
                Access your reminders, visa status, support history, and saved places from one account across the app
                experience.
              </p>

              <div className="mt-8 grid gap-3 text-sm font-semibold text-ink/65 sm:grid-cols-2">
                <div className="rounded-[1.5rem] border border-ink/10 bg-white/75 px-4 py-4 backdrop-blur">
                  Continue with your email and password.
                </div>
                <div className="rounded-[1.5rem] border border-ink/10 bg-white/75 px-4 py-4 backdrop-blur">
                  Or sign in faster with your Google account.
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={GOOGLE_PLAY_URL}
                  className="rounded-full border border-ink/10 bg-white/80 px-5 py-3 text-sm font-bold text-ink backdrop-blur transition hover:border-tide/30 hover:text-tide"
                >
                  Download on Google Play
                </a>
                <a
                  href={APP_STORE_URL}
                  className="rounded-full border border-ink/10 bg-white/80 px-5 py-3 text-sm font-bold text-ink backdrop-blur transition hover:border-tide/30 hover:text-tide"
                >
                  Download on App Store
                </a>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="relative"
            >
              <div className="overflow-hidden rounded-[2.2rem] border border-white/45 bg-white/82 p-4 shadow-float backdrop-blur">
                <div className="rounded-[1.8rem] bg-[#fcfffd] px-6 py-7 shadow-[inset_0_0_0_1px_rgba(19,34,56,0.06)] sm:px-8 sm:py-8">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.22em] text-tide">Migrant Life</p>
                      <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.03em]">Login</h2>
                    </div>
                    <div className="rounded-full bg-[#16233e] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white">
                      Account
                    </div>
                  </div>

                  <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
                    <label className="block">
                      <span className="mb-2 block text-sm font-semibold text-ink/80">Email</span>
                      <input
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="you@example.com"
                        className="h-13 w-full rounded-[1.3rem] border border-ink/10 bg-white px-4 py-3 text-base text-ink outline-none transition focus:border-tide focus:ring-4 focus:ring-tide/10"
                      />
                    </label>

                    <label className="block">
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <span className="text-sm font-semibold text-ink/80">Password</span>
                        <a href="#" className="text-sm font-semibold text-tide transition hover:text-pine">
                          Forgot password?
                        </a>
                      </div>
                      <input
                        type="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Enter your password"
                        className="h-13 w-full rounded-[1.3rem] border border-ink/10 bg-white px-4 py-3 text-base text-ink outline-none transition focus:border-tide focus:ring-4 focus:ring-tide/10"
                      />
                    </label>

                    <button
                      type="submit"
                      disabled={!canSubmit}
                      className="inline-flex h-14 w-full items-center justify-center rounded-[1.3rem] bg-ink px-5 text-base font-bold text-white transition hover:bg-[#1d3254] disabled:cursor-not-allowed disabled:bg-ink/35"
                    >
                      {loading ? "Signing in..." : "Sign in"}
                    </button>
                  </form>

                  {error ? (
                    <div className="mt-4 rounded-[1.2rem] border border-[#e6b5ae] bg-[#fff3f0] px-4 py-3 text-sm text-[#8a3a2d]">
                      {error}
                    </div>
                  ) : null}

                  {success ? (
                    <div className="mt-4 rounded-[1.2rem] border border-[#b8dec5] bg-[#f1fbf4] px-4 py-3 text-sm text-[#21633b]">
                      {success}
                    </div>
                  ) : null}

                  <div className="my-6 flex items-center gap-4 text-sm text-ink/40">
                    <div className="h-px flex-1 bg-ink/10" />
                    <span>or continue with</span>
                    <div className="h-px flex-1 bg-ink/10" />
                  </div>

                  <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className={`inline-flex h-14 w-full items-center justify-center gap-3 rounded-[1.3rem] border border-ink/10 bg-white px-5 text-base font-bold text-ink transition ${
                      hasGoogleLogin && googleReady && !googleLoading
                        ? "hover:border-tide/30 hover:text-tide"
                        : "pointer-events-none opacity-50"
                    }`}
                    disabled={!hasGoogleLogin || !googleReady || googleLoading}
                  >
                    <GoogleMark />
                    {googleLoading ? "Connecting to Google..." : "Continue with Google"}
                  </button>

                  <p className="mt-5 text-sm leading-7 text-ink/58">
                    {hasGoogleLogin
                      ? "Google sign-in uses Google Identity Services in the browser and exchanges the access token with your existing backend auth endpoint."
                      : "Set VITE_GOOGLE_LOGIN_URL in your environment to activate the Google login button."}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-ink/58">
                    {hasAppLogin
                      ? "After successful sign-in, the page will redirect to your configured app destination."
                      : "Set VITE_APP_LOGIN_URL if you want successful sign-in to redirect into your app or dashboard."}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
