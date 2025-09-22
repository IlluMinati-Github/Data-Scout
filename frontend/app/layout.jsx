import { Inter } from "next/font/google";
import "./global.css";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Data-Scout: The AI-Powered Research Compass",
  description: "Automate data discovery for researchers, academics, and journalists.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body 
        className={`${inter.variable} font-sans bg-[#1a202c] text-gray-200 flex flex-col min-h-screen`}
      >
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}