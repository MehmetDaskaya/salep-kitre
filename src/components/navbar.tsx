"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone, Mail } from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-amber-700 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">SG</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-amber-900">Sabri Güzel</h1>
              <p className="text-sm text-amber-700">Salep ve Kitre</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-amber-700 font-medium transition-colors duration-200"
            >
              Ana Sayfa
            </Link>
            <Link
              href="/salep-tarifi"
              className="text-gray-700 hover:text-amber-700 font-medium transition-colors duration-200"
            >
              Salep Tarifi
            </Link>
            <Link
              href="/dondurma-tarifi"
              className="text-gray-700 hover:text-amber-700 font-medium transition-colors duration-200"
            >
              Dondurma Tarifi
            </Link>
            <Link
              href="/kitre"
              className="text-gray-700 hover:text-amber-700 font-medium transition-colors duration-200"
            >
              Kitre
            </Link>
            <Link
              href="/iletisim"
              className="text-gray-700 hover:text-amber-700 font-medium transition-colors duration-200"
            >
              İletişim
            </Link>
          </div>

          {/* İletişim Info */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Phone className="w-4 h-4" />
              <span>+90 555 123 45 67</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Mail className="w-4 h-4" />
              <span>info@sabriguzel.com</span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-amber-700 hover:bg-amber-50 transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="flex flex-col space-y-4">
              <Link
                href="/"
                className="text-gray-700 hover:text-amber-700 font-medium py-2 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Ana Sayfa
              </Link>
              <Link
                href="/salep-tarifi"
                className="text-gray-700 hover:text-amber-700 font-medium py-2 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Salep Tarifi
              </Link>
              <Link
                href="/dondurma-tarifi"
                className="text-gray-700 hover:text-amber-700 font-medium py-2 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Dondurma Tarifi
              </Link>
              <Link
                href="/kitre"
                className="text-gray-700 hover:text-amber-700 font-medium py-2 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Kitre
              </Link>
              <Link
                href="/iletisim"
                className="text-gray-700 hover:text-amber-700 font-medium py-2 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                İletişim
              </Link>

              {/* Mobile İletişim Info */}
              <div className="pt-4 border-t border-gray-200 space-y-2">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>+90 555 123 45 67</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span>info@sabriguzel.com</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
