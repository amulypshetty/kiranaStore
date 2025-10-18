import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Sharma Kirana Store",
  description: "Your neighborhood kirana shop online",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
