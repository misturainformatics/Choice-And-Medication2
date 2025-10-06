import Link from 'next/link'
import React from 'react'

const PortalNavbar = async ({ params }: { params: Promise<{ portal: string }> }) => {
  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex space-x-8 items-center">
            <Link 
              href="/"
              className="flex items-center text-gray-800 hover:text-gray-600 transition-colors"
            >
              <span className="text-lg font-semibold">Home</span>
            </Link>
            <Link 
              href={`/${(await params).portal}/fact-sheets`}
              className="flex items-center text-gray-800 hover:text-gray-600 transition-colors"
            >
              <span className="text-lg font-semibold">Fact Sheets</span>
            </Link>
            
            <Link 
              href="/news"
              className="flex items-center text-gray-800 hover:text-gray-600 transition-colors"
            >
              <span className="text-lg">News</span>
            </Link>
          </div>

          <div className="flex items-center">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-64 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2">
                <svg
                  className="w-5 h-5 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default PortalNavbar