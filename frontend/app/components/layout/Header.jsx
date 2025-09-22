
import Link from 'next/link';

const Header = () => {
  return (
    <header className="w-full p-4 z-20 bg-slate-900/50 backdrop-blur-sm border-b border-slate-700/50">
      <nav className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-white hover:text-cyan-400 transition-colors">
          Data-Scout
        </Link>
        <div className="flex items-center space-x-6">
          <Link href="/dashboard/history" className="text-gray-300 hover:text-cyan-400 transition-colors">
            History
          </Link>
          <Link href="/pricing" className="text-gray-300 hover:text-cyan-400 transition-colors">
            Pricing
          </Link>
          <Link href="/account" className="text-gray-300 hover:text-cyan-400 transition-colors">
            Account
          </Link>
          <Link href="/login" className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">
            Login
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
