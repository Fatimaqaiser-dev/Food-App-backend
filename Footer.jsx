import React from 'react'

function Footer() {
  return (
    <div>
    


    <footer className="bg-red-600 text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        
      
        <div>
          <h2 className="text-2xl font-bold mb-2">Foodies</h2>
          <p className="text-sm">
            Delivering your favorite food hot & fresh to your doorstep.
          </p>
        </div>

      
        <div>
          <h3 className="font-semibold mb-2">Quick Links</h3>
          <ul>
            <li><a href="/" className="hover:underline">Home</a></li>
            <li><a href="/menu" className="hover:underline">Menu</a></li>
            <li><a href="#" className="hover:underline">About</a></li>
            <li><a href="#" className="hover:underline">Contact</a></li>
          </ul>
        </div>

       
        <div>
          <h3 className="font-semibold mb-2">Contact</h3>
          <p>Email: support@burgerhub.com</p>
          <p>Phone: +92 300 1234567</p>
          <p>Address: 123 Food Street, Karachi, Pakistan</p>
        </div>

     
        <div>
          <h3 className="font-semibold mb-2">Follow Us</h3>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="hover:text-yellow-300">Facebook</a>
            <a href="#" className="hover:text-yellow-300">Instagram</a>
            <a href="#" className="hover:text-yellow-300">Twitter</a>
          </div>
        </div>

      </div>

      <div className="bg-red-700 text-center text-sm py-4 mt-4">
        &copy; 2025 Foodies. All rights reserved.
      </div>
    </footer>



    </div>
  )
}

export default Footer

