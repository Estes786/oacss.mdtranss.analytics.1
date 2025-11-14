'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, BarChart3 } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <BarChart3 className="text-primary-600" size={32} />
            <span className="text-xl font-bold text-gray-900">
              OASIS <span className="text-primary-600">Analytics</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/about" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Tentang Kami
            </Link>
            <Link href="/pricing" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Harga
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Kontak
            </Link>
            <Link href="/dashboard" className="btn-primary">
              Mulai Sekarang
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-700 hover:text-primary-600 transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-3">
            <Link
              href="/about"
              className="block text-gray-700 hover:text-primary-600 font-medium py-2 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Tentang Kami
            </Link>
            <Link
              href="/pricing"
              className="block text-gray-700 hover:text-primary-600 font-medium py-2 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Harga
            </Link>
            <Link
              href="/contact"
              className="block text-gray-700 hover:text-primary-600 font-medium py-2 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Kontak
            </Link>
            <Link
              href="/dashboard"
              className="block btn-primary text-center"
              onClick={() => setIsOpen(false)}
            >
              Mulai Sekarang
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
