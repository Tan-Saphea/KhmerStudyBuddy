import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { getServerSession } from "next-auth";

// Dev-only mock login (no Google). Never active in production.
export const MOCK_LOGIN = process.env.MOCK_LOGIN === "true" && process.env.NODE_ENV !== "production";
export const MOCK_USER = { id: "mock-student", email: "student@mock.local", name: "សិស្សសាកល្បង" };


export const authOptions = {
  providers: MOCK_LOGIN
    ? [CredentialsProvider({ id: "mock", name: "Mock", credentials: {}, authorize: async () => MOCK_USER })]
    : [
        GoogleProvider({
          clientId: process.env.GOOGLE_CLIENT_ID ?? "",
          clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
        }),
      ],
  session: { strategy: "jwt" },
  pages: { signIn: "/" },
};

export const getSession = () => getServerSession(authOptions);

export function isAdmin(email) {
  const list = (process.env.ADMIN_EMAILS ?? "").split(",").map((s) => s.trim().toLowerCase());
  return !!email && list.includes(email.toLowerCase());
}
