"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link href="/">
          <Image
            src="/saltandlight.png"
            alt="logo"
            width={50}
            height={50}
          ></Image>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-green-700 font-medium">
          <Link
            href="/"
            className="hover:text-green-800 transition-all ease-in-out duration-500 hover:scale-110"
          >
            Home
          </Link>
          <Link
            href="#events"
            className="hover:text-green-800 transition-all ease-in-out duration-500 hover:scale-110"
          >
            Events
          </Link>
          <Link
            href="/about"
            className="hover:text-green-800 transition-all ease-in-out duration-500 hover:scale-110"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="hover:text-green-800 transition-all ease-in-out duration-500 hover:scale-110"
          >
            Contact
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-gray-700 focus:outline-none"
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 8h16M4 16h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="flex flex-col px-4 py-3 space-y-2 text-gray-700 font-medium">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="hover:text-indigo-600 transition"
            >
              Home
            </Link>
            <Link
              href="#events"
              onClick={() => setMenuOpen(false)}
              className="hover:text-indigo-600 transition"
            >
              Events
            </Link>
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="hover:text-indigo-600 transition"
            >
              About
            </Link>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="hover:text-indigo-600 transition"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
