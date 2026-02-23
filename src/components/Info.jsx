import React from 'react'
import { Link } from 'react-router-dom'

const Info = () => {
    return (
<div className="bg-gray-50 p-4 md:p-10 min-h-screen">
  <div className="flex flex-col md:flex-row gap-8">

    {/* Left Panel */}
    <div className="bg-white w-full md:w-[550px] p-4 rounded-lg shadow-md flex flex-col items-center gap-10 justify-center">
      
      <div className="text-center">
        <img
          className="w-[150px] h-[150px] mx-auto rounded-full"
          src="data:image/webp;base64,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"
          alt=""
        />
        <h1 className="text-xl font-semibold mt-2">दत्तात्रय विठोबा भरणे</h1>
        <h2 className="text-md text-gray-500">महाराष्ट्र राज्य मंत्री – कृषी विभाग आणि इतर संबंधित विभाग</h2>
      </div>

      <div className="text-center">
        <img
          className="w-[150px] h-[150px] mx-auto rounded-full"
          src="https://th.bing.com/th/id/OIP.5XjGHETTc1gCIPe58ielEQHaEK?w=277&h=180&c=7&r=0&o=7&cb=defcachec2&dpr=1.3&pid=1.7&rm=3"
          alt=""
        />
        <h1 className="text-xl font-semibold mt-2">बच्चू भाऊ कडू</h1>
        <h2 className="text-md text-gray-500">माजी आमदार</h2>
      </div>

    </div>

    {/* Right Panel */}
    <div className="bg-white w-full p-6 rounded-lg shadow-md flex flex-col justify-between">
      <div>
        <h1 className="text-3xl md:text-4xl font-semibold mb-6 text-center md:text-left">
          गाव कनेक्ट: ज्ञान, सेवा, संपर्क – एकत्र
        </h1>
        <p className="text-lg md:text-2xl mb-6 text-justify">
          शेतकऱ्यांसाठी एक सर्वसमावेशक अ‍ॅप जिथे तुम्ही जवळच्या कृषी सेवा शोधू शकता, तज्ज्ञांचा सल्ला घेऊ शकता, इतर शेतकऱ्यांशी संपर्क साधू शकता, थेट खरेदी-विक्री करू शकता आणि हवामान, पिक काळजी व योजना अपडेट्स मिळवू शकता – अगदी ऑफलाइनसुद्धा!
        </p>
        <div className="flex justify-center md:justify-start">
          <Link to="/about">
          <button className="bg-green-800 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition">
            अधिक माहिती पाहा
          </button>
          </Link>
          
        </div>
      </div>

      <div className="flex justify-center md:justify-end mt-6">
        <img
          className="w-full max-w-[400px] h-auto rounded-lg"
          src="./1.png"
          alt=""
        />
      </div>
    </div>

  </div>
</div>


    )
}

export default Info
