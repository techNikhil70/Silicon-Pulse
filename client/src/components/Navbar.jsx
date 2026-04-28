import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="h-20 bg-white shadow-md">
        <div className="h-10 flex items-center justify-between px-6">
            <Link to="/" className="text-yellow-500 font-bold text-lg">SILICON PULSE</Link>
            
            <div className="flex"> 
              <input type="text" placeholder='Search' 
                className="border border-grey-300 rounded-l-md px-4 py-1 focus:outline-none focus:ring-1">
              </input>
              <button
                className="bg-yellow-500 text-white px-1 py-1 rounded-r-md hover:bg-yellow-600 transition">
                Search
              </button>
            </div>

            <Link to="/signin" className="text-sm text-gray-700">Hello, sign in</Link>

            <Link>Cart</Link>
        </div>

        <div className="bg-red-100 flex items-center space-x-6 px-6 py-2 text-sm">
            <Link className="hover:text-red-600">Products</Link>
            <Link className="hover:text-red-600">Latest</Link>
            <Link className="hover:text-red-600">Tranding</Link>

            <button className="ml-auto bg-gray-800 text-white px-3 py-1 rounded hover:bg-gray-700 transition">Enable DarkMode</button>
        </div>
    </nav>
  )
}

export default Navbar
