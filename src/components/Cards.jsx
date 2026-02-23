import React from "react";
import { FaTractor, FaUserTie, FaUsers, FaShoppingCart, FaBell } from "react-icons/fa";
import { FaBookOpenReader } from "react-icons/fa6";

export default function Features() {
  const features = [
    {
      icon: <FaTractor className="text-green-600 w-10 h-10 mb-4" />,
      title: "स्थानिक कृषी सेवा",
      description:
        "बीज, खत, उपकरण भाड्याने घेणे आणि शेत सांभाळण्याच्या सेवांसाठी जवळच्या सेवा शोधा.",
    },
    {
      icon: <FaUserTie className="text-green-600 w-10 h-10 mb-4" />,
      title: "तज्ज्ञ मार्गदर्शन",
      description:
        "पिक लागवड, खत व्यवस्थापन आणि कीड नियंत्रणाबाबत वैयक्तिक सल्ल्यासाठी कृषिविज्ञानी आणि पिक तज्ज्ञांशी संपर्क साधा.",
    },
    {
      icon: <FaUsers className="text-green-600 w-10 h-10 mb-4" />,
      title: "शेतीदारांशी संपर्क साधा",
      description:
        "तुमच्या परिसरातील इतर शेतीदारांसोबत ज्ञान शेअर करा, प्रश्न विचारा आणि सहकार्य करा.",
    },
    {
      icon: <FaShoppingCart className="text-green-600 w-10 h-10 mb-4" />,
      title: "खरेदी & विक्री",
      description:
        "समुदायातील इतरांसोबत थेट बियाणे, साधने आणि पिकलेली उत्पादने व्यापार करा.",
    },
    {
      icon: <FaBell className="text-green-600 w-10 h-10 mb-4" />,
      title: "पिक सूचना & अपडेट्स",
      description:
        "हवामानाची माहिती, पिकांची काळजी घेण्याचे मार्गदर्शन आणि शासनाच्या योजनेची माहिती मिळवा.",
    },
    {
      icon: <FaBookOpenReader className="text-green-600 w-10 h-10 mb-4" />,
      title: "ऑफलाइन सुविधा",
      description:"इंटरनेटशिवाय पिक, साधने आणि नोटिफिकेशन्सची माहिती मिळवा."
    },
  ];

  return (
    <div className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-4 text-gray-800">आमची प्रमुख वैशिष्ट्ये</h2>
        <p className="text-gray-600 mb-12">
         शेतकऱ्यांसाठी सेवा, सल्ला, बाजारभाव आणि ऑफलाइन सुविधा.
        </p>

        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
            >
              <div className="flex justify-center">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
