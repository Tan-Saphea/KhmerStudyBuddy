"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import Button from "@/components/ui/Button";

export default function SignInButton({ mock = false }) {
  const [loading, setLoading] = useState(false);
  return (
    <Button
      loading={loading}
      className="w-full"
      onClick={() => {
        setLoading(true);
        signIn(mock ? "mock" : "google", { callbackUrl: "/onboarding" });
      }}
    >
      {mock ? "ចូលសាកល្បង (Mock)" : "ចាប់ផ្តើមជាមួយ Google"}
    </Button>
  );
}
