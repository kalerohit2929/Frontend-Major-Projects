import React, { useState } from "react";

const features = [
  {
    id: 1,
    title: "स्थानिक कृषी सेवा",
    description: [
      "बीज, खत, उपकरण भाड्याने घेणे आणि शेत सांभाळण्याच्या सेवांसाठी जवळच्या सेवा शोधा.",
    ],
  },
  {
    id: 2,
    title: "तज्ज्ञ मार्गदर्शन",
    description: [
      "पिक लागवड, खत व्यवस्थापन आणि कीड नियंत्रणाबाबत वैयक्तिक सल्ल्यासाठी कृषिविज्ञानी आणि पिक तज्ज्ञांशी संपर्क साधा.",
    ],
  },
  {
    id: 3,
    title: "शेतीदारांशी संपर्क साधा",
    description: [
      "तुमच्या परिसरातील इतर शेतीदारांसोबत ज्ञान शेअर करा, प्रश्न विचारा आणि सहकार्य करा.",
    ],
  },
  {
    id: 4,
    title: "खरेदी & विक्री",
    description: [
      "समुदायातील इतरांसोबत थेट बियाणे, साधने आणि पिकलेली उत्पादने व्यापार करा.",
    ],
  },
  {
    id: 5,
    title: "पिक सूचना & अपडेट्स",
    description: [
      "हवामानाची माहिती, पिकांची काळजी घेण्याचे मार्गदर्शन आणि शासनाच्या योजनेची माहिती मिळवा.",
    ],
  },
  {
    id: 6,
    title: "ऑफलाइन सुविधा",
    description: [
      "इंटरनेटशिवाय पिक, साधने आणि नोटिफिकेशन्सची माहिती मिळवा.",
    ],
  },
];

export default function KeyFeatures() {
  const [openId, setOpenId] = useState(null);
  const [checkedItems, setCheckedItems] = useState({});

  const toggleFeature = (id) => {
    setOpenId(openId === id ? null : id);
  };

  const handleCheck = (featureId, index) => {
    const key = `${featureId}-${index}`;
    setCheckedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-green-700 text-center mb-8">
          आमची प्रमुख वैशिष्ट्ये
        </h2>

        <div className="space-y-4">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="border rounded-lg bg-white shadow p-6"
            >
              <h3 className="font-semibold text-gray-800 text-lg mb-2">
                {feature.title}
              </h3>

              <button
                className="text-green-700 underline mb-2"
                onClick={() => toggleFeature(feature.id)}
              >
                {openId === feature.id ? "छुपवा" : "तपशील पहा"}
              </button>

              {openId === feature.id && (
                <ul className="list-disc list-inside text-gray-600 space-y-1 mt-2">
                  {feature.description.map((desc, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={checkedItems[`${feature.id}-${idx}`] || false}
                        onChange={() => handleCheck(feature.id, idx)}
                        className="w-4 h-4 text-green-700 border-gray-300 rounded"
                      />
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

