import { useState } from "react"
import { Link } from "react-router-dom"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-green-700 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <div className="text-xl font-bold">
            <Link to="/">Village Connect</Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="hover:text-green-200 transition">
              मुख्यपृष्ठ
            </Link>

            <Link to="/serviceDetails" className="hover:text-green-200 transition">
              योजना
            </Link>

            <Link to="/Cropprice" className="hover:text-green-200 transition">
              पिकांचे दर
            </Link>

            <Link to="/Forum" className="hover:text-green-200 transition">
              चर्चा मंच
            </Link>

            {/* <Link to="/services" onClick={() => setIsOpen(false)} className="block">
              Services
            </Link> */}

            {/* New Post Button */}
            <button className="bg-white text-green-700 px-4 py-1 rounded font-medium">
             नवीन पोस्ट
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-green-800 px-4 pb-4 space-y-3">
          <Link to="/" onClick={() => setIsOpen(false)} className="block">
            मुख्यपृष्ठ
          </Link>




          <Link to="/serviceDetails" onClick={() => setIsOpen(false)} className="block">
           योजना
          </Link>

          <Link to="/Cropprice" onClick={() => setIsOpen(false)} className="block">
            पिकांचे दर
          </Link>

          <Link to="/Forum" onClick={() => setIsOpen(false)} className="block">
           चर्चा मंच
          </Link>

          {/* <Link to="/services" onClick={() => setIsOpen(false)} className="block">
            Services
          </Link> */}

          <button className="w-full bg-white text-green-700 px-4 py-1 rounded font-medium">
            + नवीन पोस्ट
          </button>
        </div>
      )}
    </nav>
  )
}

