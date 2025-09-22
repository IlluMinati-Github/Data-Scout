
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="w-full p-4 z-20 bg-slate-900/50 backdrop-blur-sm border-t border-slate-700/50">
      <div className="container mx-auto flex justify-between items-center text-sm text-gray-400">
        <p>&copy; {new Date().getFullYear()} Data-Scout. All rights reserved.</p>
        <div className="flex items-center space-x-6">
          <Link href="/about" className="hover:text-cyan-400 transition-colors">About</Link>
          <Link href="/faq" className="hover:text-cyan-400 transition-colors">FAQ</Link>
          <Link href="/terms" className="hover:text-cyan-400 transition-colors">Terms of Service</Link>
          <Link href="/privacy" className="hover:text-cyan-400 transition-colors">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
