'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-primary/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-center relative h-20">
          {/* Desktop Navigation - Left Side */}
          <div className="hidden md:flex items-center space-x-8 absolute left-0">
            <Link href="/" className="font-body text-sm font-medium uppercase tracking-[2px] text-primary-foreground hover:text-accent transition-colors">
              Home
            </Link>
            <Link href="/academy" className="font-body text-sm font-medium uppercase tracking-[2px] text-primary-foreground hover:text-accent transition-colors">
              Academy
            </Link>
          </div>

          {/* Centered Logo */}
          <Link href="/" className="flex items-center -mt-8">
            <img 
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1756516113620-1e8r3i98gvx.png"
              alt="Embrace Beauty Logo" 
              className="h-60 w-auto"
            />
          </Link>

          {/* Desktop Navigation - Right Side */}
          <div className="hidden md:flex items-center space-x-8 absolute right-0">

            <Link
              href="/book"
              className="font-body text-sm font-medium uppercase tracking-[1px] bg-accent text-accent-foreground py-2 px-6 transition-colors hover:bg-accent/80"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-primary-foreground absolute right-0"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-primary border-t border-primary-foreground/20">
            <div className="py-4 space-y-4">
              <Link href="/" className="block font-body text-sm font-medium uppercase tracking-[2px] text-primary-foreground hover:text-accent transition-colors px-4">
                Home
              </Link>
              <Link href="/academy" className="block font-body text-sm font-medium uppercase tracking-[2px] text-primary-foreground hover:text-accent transition-colors px-4">
                Academy
              </Link>
              
              <Link
                href="/book"
                className="block font-body text-sm font-medium uppercase tracking-[1px] bg-accent text-accent-foreground py-2 px-6 mx-4 text-center transition-colors hover:bg-accent/80"
              >
                Book Now
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}