"use client";

import Image from "next/image";
import { Suspense, useState, useEffect } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  AccessDenied: "Access denied. Make sure your Google account has a verified email and is allowed to sign in.",
  Configuration: "Google sign-in is not properly configured. Please check the server environment variables.",
  OAuthCallbackError: "Google sign-in failed during callback. Check your redirect URI and try again.",
  OAuthSignin: "Could not initiate Google sign-in. Please try again.",
  Default: "Sign-in failed. Please try again.",
};

function GoogleIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { status } = useSession();

  const [error, setError] = useState("");
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const authErrorParam = searchParams.get("error");
  const displayedError =
    error ||
    (authErrorParam
      ? AUTH_ERROR_MESSAGES[authErrorParam] || AUTH_ERROR_MESSAGES.Default
      : "");

  useEffect(() => {
    if (status === "authenticated") {
      router.push("/");
    }
  }, [status, router]);

  if (status === "authenticated") return null;

  const handleGoogleSignIn = async () => {
    setError("");
    setIsGoogleLoading(true);
    try {
      await signIn("google", { redirectTo: "/" });
    } catch {
      setError("Could not start Google sign-in. Please try again.");
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#02020a] p-4 relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-[-10%] w-[500px] h-[500px] bg-purple-700/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <Image
            src="/logo.png"
            alt="Focus Path Logo"
            width={64}
            height={64}
            priority
            className="w-16 h-16 rounded-full shadow-lg shadow-blue-500/20 mx-auto mb-4"
          />
          <h1 className="text-3xl font-bold text-white mb-2">Focus Path</h1>
          <p className="text-gray-400">Your ultimate productivity hub</p>
        </div>

        <Card className="bg-white/[0.03] border-white/10 backdrop-blur-3xl shadow-2xl shadow-purple-900/20">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-white">
              Welcome to Focus Path
            </CardTitle>
            <CardDescription className="text-center text-gray-400">
              Sign in with your Google account to access your dashboard
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {displayedError && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-xl text-sm text-center backdrop-blur-md">
                {displayedError}
              </div>
            )}

            <Button
              type="button"
              variant="outline"
              onClick={handleGoogleSignIn}
              disabled={isGoogleLoading}
              className="w-full h-11 bg-white/5 border-white/15 text-white hover:bg-white/10 hover:text-white transition-colors gap-2.5 text-sm font-medium"
            >
              {isGoogleLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <GoogleIcon />
              )}
              <span>Continue with Google</span>
            </Button>

            <p className="text-xs text-center text-gray-500">
              Fast, passwordless sign-in secured by Google.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#02020a]">
          <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
