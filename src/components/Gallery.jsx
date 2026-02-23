import React from 'react'

const Gallery = () => {
    const services = [
  {
    id: 1,
    title: "कृषी सहाय्य",
    description: "शेतकर्‍यांना आधुनिक तंत्रज्ञान व मार्गदर्शन मोफत प्रदान केले जाते.",
    image: "https://th.bing.com/th/id/OIP.T3hWbte7Vt30OcyBBK5bWQHaEK?w=322&h=181&c=7&r=0&o=7&cb=defcachec2&dpr=1.3&pid=1.7&rm=3",
  },
  {
    id: 2,
    title: "आरोग्य तपासणी",
    description: "संपूर्ण कुटुंबासाठी मोफत आरोग्य तपासणी शिबिरे.",
    image: "https://th.bing.com/th/id/OIP.sPGmt8ddAfih_U30iar2VgHaFj?w=222&h=180&c=7&r=0&o=7&cb=defcachec2&dpr=1.3&pid=1.7&rm=3",
  },
  {
    id: 3,
    title: "शिक्षण सहाय्य",
    description: "विद्यार्थ्यांसाठी मोफत शिक्षण सामग्री व मार्गदर्शन.",
    image: "https://tse1.mm.bing.net/th/id/OIP.Z8J7bDGsa-llunoCu2QjLwHaFj?cb=defcachec2&pid=ImgDet&w=184&h=138&c=7&dpr=1.3&o=7&rm=3",
  },
  {
    id: 4,
    title: "जलपुरवठा सल्ला",
    description: "पिण्याच्या पाणी व सिंचन व्यवस्थेसाठी मोफत सल्ला.",
    image: "https://kj1bcdn.b-cdn.net/media/87680/madurai-collector.jpg",
  },
];
  return (
    <div>
         <div className="px-6 py-16 bg-gray-50">
      <h1 className="text-3xl font-bold text-center mb-12 text-gray-800">
        आमच्या मोफत सेवा
      </h1>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer"
          >
            {/* Service Image */}
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-64 object-cover transform transition duration-500 group-hover:scale-110"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-center items-center text-center px-4">
              <h2 className="text-white text-xl font-bold mb-2">
                {service.title}
              </h2>
              <p className="text-white text-sm">{service.description}</p>
              <button className="mt-4 px-4 py-2 bg-white text-gray-800 font-semibold rounded-full hover:bg-gray-100 transition">
                अधिक जाणून घ्या
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
      
    </div>
  )
}

export default Gallery
