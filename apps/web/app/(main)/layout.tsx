import { NavBar } from "@/components/ui/NavBar";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavBar />
      <main className="mx-auto w-full max-w-4xl px-4 py-6 sm:py-10">{children}</main>
    </>
  );
}
