import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/auth/AuthForm";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [
    { title: "Sign in or create an account | FusionAircon" },
    { name: "description", content: "Securely sign in or create your FusionAircon account." },
    { property: "og:title", content: "FusionAircon account access" },
    { property: "og:description", content: "Securely sign in or create your FusionAircon account." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: AuthPage,
});

function AuthPage() {
  return <main className="min-h-screen hero-bg px-4 py-20"><div className="mx-auto grid min-h-[calc(100vh-10rem)] max-w-md place-items-center"><AuthForm mode="login" /></div></main>;
}
