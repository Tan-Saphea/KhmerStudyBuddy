import { Kantumruy_Pro } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";

const kantumruy = Kantumruy_Pro({
  subsets: ["khmer", "latin"],
  variable: "--font-kantumruy",
  display: "swap",
});

export const metadata = {
  title: "Khmer AI Study Buddy",
  description: "មិនត្រឹមតែប្រាប់ចម្លើយ តែជួយឱ្យសិស្សយល់ពីកំហុសរបស់ខ្លួន",
};

export default function RootLayout({ children }) {
  return (
    <html lang="km" data-scroll-behavior="smooth" className={kantumruy.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
