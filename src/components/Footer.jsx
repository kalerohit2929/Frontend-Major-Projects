import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-10 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {/* About / Contact */}
        <div>
          <h2 className="text-xl font-bold mb-4">Village Connect</h2>
          <p>संपर्क: Rohit Kale</p>
          <p>ई-मेल: <a href="kalerohit291@gmail.com" className="text-green-400 hover:underline">kalerohit291@gmail.com</a></p>
          <p className="mt-2 text-gray-400 text-sm">© 2026 Village Connect. सर्व हक्क राखीव आहेत.</p>
        </div>

        {/* Government / NGO Logos */}
        <div>
          <h2 className="text-xl font-bold mb-4">सहभागी संस्था</h2>
          <div className="flex flex-wrap gap-4">
            <img
              src="https://www.ngo4you.com/wp-content/uploads/2025/05/Small-Farmers-Agribusiness-Consortium-SFAC.jpg"
              alt="Government Logo"
              className="w-16 h-16 object-contain rounded-lg shadow-lg"
            />
            <img
              src="https://www.ngo4you.com/wp-content/uploads/2025/05/Seva-Bharati-Delhi.jpg"
              alt="NGO Logo"
              className="w-16 h-16 object-contain rounded-lg shadow-lg"
            />
            {/* Add more logos if needed */}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-bold mb-4">लवकर प्रवेश</h2>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#services" className="hover:text-green-400">मोफत सेवा</a></li>
            <li><a href="#schemes" className="hover:text-green-400">योजना</a></li>
            <li><a href="#team" className="hover:text-green-400">आमची टीम</a></li>
            <li><a href="#contact" className="hover:text-green-400">संपर्क करा</a></li>
          </ul>
        </div>
      </div>

      {/* Optional bottom bar */}
      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-gray-400 text-sm">
        Developed by रोहित काळे | सर्व हक्क राखीव
      </div>
    </footer>
  );
}
