"use client";

import React from 'react';
import { ArrowUp, Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
    // Scroll to the top of the page smoothly
    const handleBackToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <footer className="bg-primary text-primary-foreground font-body">
            <div className="container mx-auto px-6 py-4">
                {/* Mobile Back to Top Button - Above Logo */}
                <div className="flex justify-center mb-6 md:hidden">
                    <button
                        onClick={handleBackToTop}
                        className="flex items-center justify-center w-12 h-12 rounded-full border border-primary-foreground/30 hover:border-primary-foreground transition-colors duration-200 group"
                        aria-label="Back to top"
                    >
                        <ArrowUp size={20} className="text-primary-foreground/80 group-hover:text-primary-foreground transition-colors duration-200" />
                    </button>
                </div>

                {/* Main Footer Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-4 items-start">
                    
                    {/* Quick Links - Left Side */}
                    <div className="space-y-2">
                        <ul className="space-y-1">
                            <li>
                                <Link href="/" className="group relative inline-block text-sm text-primary-foreground/80 hover:text-primary-foreground transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                                    <span className="relative z-10">Home</span>
                                    <div className="absolute inset-0 bg-accent/20 rounded transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                                </Link>
                            </li>

                            <li>
                                <Link href="/book" className="group relative inline-block text-sm text-primary-foreground/80 hover:text-primary-foreground transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                                    <span className="relative z-10">Book Now</span>
                                    <div className="absolute inset-0 bg-accent/20 rounded transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                                </Link>
                            </li>
                            <li>
                                <Link href="/academy" className="group relative inline-block text-sm text-primary-foreground/80 hover:text-primary-foreground transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                                    <span className="relative z-10">Academy</span>
                                    <div className="absolute inset-0 bg-accent/20 rounded transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Logo - Center */}
                    <div className="flex flex-col justify-center items-center space-y-3">
                        <img 
                            src="/MEDIA/BLACK LOGO.png?v=2" 
                            alt="Embrace Beauty Logo" 
                            className="h-56 w-auto -mt-16"
                        />
                        
                        {/* Social Media & Contact Icons - Centered under logo */}
                        <div className="flex space-x-3">
                            <a 
                                href="https://www.instagram.com/embracebeautymua/" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.204-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                                </svg>
                            </a>
                            <a 
                                href="#" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                                </svg>
                            </a>
                            {/* Email Icon */}
                            <div className="group relative">
                                <svg className="w-5 h-5 text-primary-foreground/80 cursor-pointer" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M0 3v18h24V3H0zm21.518 2L12 12.713 2.482 5h19.036zM2 19V7.183l10 8.104 10-8.104V19H2z"/>
                                </svg>
                                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-primary-foreground text-primary text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                                    hello@embracebeauty.com
                                </div>
                            </div>
                            {/* Phone Icon */}
                            <div className="group relative">
                                <svg className="w-5 h-5 text-primary-foreground/80 cursor-pointer" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19c-.54 0-.99.45-.99.99 0 9.4 7.6 17 17 17 .54 0 .99-.45.99-.99v-3.45c0-.54-.45-.99-.99-.99z"/>
                                </svg>
                                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-primary-foreground text-primary text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                                    +1 (514) 555-0123
                                </div>
                            </div>
                        </div>

                    </div>
                    
                    {/* Desktop Back to Top Button - Right Side */}
                    <div className="hidden md:flex justify-end items-start">
                    <button
                        onClick={handleBackToTop}
                            className="flex items-center gap-2 text-sm uppercase tracking-[1px] text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200 group"
                        aria-label="Back to top"
                    >
                        <span>Back to top</span>
                            <div className="w-6 h-6 rounded-full border border-current flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                                <ArrowUp size={14} />
                        </div>
                    </button>
                    </div>
                </div>

                {/* Bottom Row - Copyright, Social Icons, and Credits */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-4">
                    {/* Copyright - Left */}
                    <div className="text-sm text-primary-foreground/70 text-center md:text-left">
                        <p>© 2025 Embrace Beauty. All rights reserved.</p>
                    </div>



                    {/* Made by Hendel - Right */}
                    <div className="text-sm text-primary-foreground/70 text-center md:text-right">
                        <p>
                            made by{' '}
                        <a 
                            href="https://hendeldev.com" 
                            target="_blank" 
                            rel="noopener noreferrer"
                                className="hover:text-primary-foreground transition-colors duration-200 underline underline-offset-2"
                        >
                            Hendel
                        </a>
                    </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}