import React from "react";

const comments = [
  {
    name: "राम पाटील",
    role: "शेतकरी",
    comment:
      "Village Connect मुळे आमच्या कामात खूप सोपेपणा आला. टीम नेहमी वेळेवर मदत करते."
  },
  {
    name: "संगीता देशमुख",
    role: "ग्रामस्थ",
    comment:
      "ही टीम खूप शिस्तबद्ध आहे. प्रत्येक काम नीट आणि जबाबदारीने केले जाते."
  },
  {
    name: "महेश जाधव",
    role: "तरुण शेतकरी",
    comment:
      "कोणतीही अडचण असली तरी Village Connect चा सपोर्ट लगेच मिळतो."
  },
  {
    name: "गाव विकास समिती",
    role: "संस्था",
    comment:
      "गावाच्या प्रगतीसाठी ही टीम प्रामाणिकपणे आणि एकजुटीने काम करते."
  },
  {
    name: "सीता पवार",
    role: "महिला शेतकरी",
    comment:
      "कामातील शिस्त आणि लोकांशी बोलण्याची पद्धत खूप चांगली आहे."
  },
  {
    name: "अनिल शिंदे",
    role: "शेतकरी",
    comment:
      "Village Connect मुळे योग्य माहिती आणि मार्गदर्शन मिळते."
  }
];

const VillageComments = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 py-12 px-4">
      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-green-800">
          Village Connect बद्दल लोकांचे मत
        </h2>
        <p className="text-gray-600 mt-2">
          आमच्या सेवांबद्दल गावकऱ्यांचे अनुभव
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {comments.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition duration-300 relative"
          >
            {/* Quote icon */}
            <span className="absolute top-4 right-4 text-green-200 text-4xl">
              ❝
            </span>

            <p className="text-gray-700 mb-6 leading-relaxed">
              {item.comment}
            </p>

            <div className="border-t pt-4">
              <h4 className="font-semibold text-green-700">
                {item.name}
              </h4>
              <p className="text-sm text-gray-500">
                {item.role}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VillageComments;