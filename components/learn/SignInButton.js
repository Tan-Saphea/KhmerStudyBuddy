"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import Button from "@/components/ui/Button";

export default function SignInButton() {
  const [loading, setLoading] = useState(false);
  return (
    <Button
      loading={loading}
      className="w-full"
      onClick={() => {
        setLoading(true);
        signIn("google", { callbackUrl: "/onboarding" });
      }}
    >
      ចាប់ផ្តើមជាមួយ Google
    </Button>
  );
}
