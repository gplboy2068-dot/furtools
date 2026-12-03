import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getActiveUser, handleGoogleRedirectResult, signInWithEmail, signUpWithEmail } from "@/lib/custom-google-auth";
import { CustomGoogleLogin } from "@/components/custom-google-login";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — FurTools" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    // Check if returning from Google OAuth redirect with hash/query parameters.
    // Only navigate to /dashboard once the D1 exchange has settled AND
    // created a server session. If the exchange failed, stay on this page
    // and show the error — do not silently land the user on /dashboard with
    // a local-only session (no admin access).
    handleGoogleRedirectResult().then((result) => {
      if (result.handled) {
        if (result.d1Ok) {
          navigate({ to: "/dashboard" });
        } else {
          toast.error("Google sign-in worked but the site session could not be created — please try again or use email sign-in.");
        }
        return;
      }

      getActiveUser().then((user) => {
        if (user) navigate({ to: "/dashboard" });
      });
    });

  }, [navigate]);



  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signup") {
        await signUpWithEmail(email, password);
        toast.success("Account created — you are signed in.");
      } else {
        await signInWithEmail(email, password);
      }
      navigate({ to: "/dashboard" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <Breadcrumbs items={[{ label: "Sign in" }]} />
      <div className="mt-6 rounded-2xl border border-border bg-card p-8 shadow-sm">
        <h1 className="font-display text-2xl font-semibold">
          {mode === "signin" ? "Welcome back" : "Create your account"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Sign in to manage your pets, reminders, and health records.
        </p>
        <CustomGoogleLogin
          className="mt-6"
          onSuccess={() => navigate({ to: "/dashboard" })}
        />

        <div className="my-4 flex items-center gap-3 text-xs uppercase tracking-wide text-muted-foreground">
          <div className="h-px flex-1 bg-border" />
          <span>or</span>
          <div className="h-px flex-1 bg-border" />
        </div>
        <form className="space-y-4" onSubmit={submit}>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5" />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1.5" />
          </div>
          <Button type="submit" disabled={busy} className="w-full rounded-full">
            {busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Sign up"}
          </Button>
        </form>
        <div className="mt-4 text-center text-sm text-muted-foreground">
          {mode === "signin" ? (
            <>
              No account?{" "}
              <button className="text-primary hover:underline" onClick={() => setMode("signup")}>
                Sign up
              </button>
            </>
          ) : (
            <>
              Already have one?{" "}
              <button className="text-primary hover:underline" onClick={() => setMode("signin")}>
                Sign in
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
