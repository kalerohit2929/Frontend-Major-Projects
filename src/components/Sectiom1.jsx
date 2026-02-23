import React from 'react'
import { Link } from "react-router-dom";

const Sectiom1 = () => {
    return (
        <div className="h-screen relative w-full">
  {/* Background Image */}
  <div
    className="absolute inset-0 w-full h-full bg-cover bg-center"
    style={{ backgroundImage: "url('/P2.jpg')" }}
  ></div>

  {/* Transparent Overlay */}
  <div className="absolute inset-0 bg-black/50"></div>

  {/* Content */}
  <div className="relative z-10 flex items-center justify-center h-full px-6 md:px-16">
    <div className="text-center text-white max-w-3xl">
      <h1 className="text-4xl md:text-6xl font-bold mb-4">
        फार्म नेटवर्क: शेतीसाठी एक नवे व्यासपीठ
      </h1>
      <p className="text-base md:text-lg mb-6">
        फार्म नेटवर्क शेतकऱ्यांना आवश्यक सेवा आणि तज्ज्ञांची मदत जोडतो,<br />
        ज्यामुळे समुदाय वाढतात आणि प्रगती करतात.
      </p>

      <Link to="/services">
        <button className="bg-green-700 hover:bg-green-600 px-6 py-3 rounded-xl text-lg transition duration-300">
          उपलब्ध सेवा पहा
        </button>
      </Link>
    </div>
  </div>
</div>
    )
}

export default Sectiom1
