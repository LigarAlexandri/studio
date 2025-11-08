import { Leaf } from 'lucide-react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Leaf className="h-7 w-7 text-primary" />
          <h1 className="text-2xl font-bold text-primary font-headline">
            SawitSakti
          </h1>
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link
            href="#market-data"
            className="text-foreground/80 hover:text-primary transition-colors"
          >
            Market Data
          </Link>
          <Link
            href="#analysis"
            className="text-foreground/80 hover:text-primary transition-colors"
          >
            Analysis
          </Link>
          <Link
            href="#history"
            className="text-foreground/80 hover:text-primary transition-colors"
          >
            History
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
};

export default Header;
