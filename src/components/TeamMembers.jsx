import React from "react";

const teamMembers = [
  {
    id:"P",
    name: "प्रवीण मोरे",
    profession: "प्रकल्प समन्वयक",
    work: "गावकऱ्यांच्या गरजा समजून घेऊन विविध सेवांचा योग्य समन्वय साधणे."
  },
  {
     id:"K",
    name: "कविता जाधव",
    profession: "समुदाय व्यवस्थापक",
    work: "लोकांच्या समस्या ऐकून त्यावर वेळेवर मदत व मार्गदर्शन देणे."
  },
  {
     id:"S",
    name: "सचिन पाटील",
    profession: "तांत्रिक सहाय्य अधिकारी",
    work: "तंत्रज्ञानाच्या माध्यमातून सेवा लोकांपर्यंत पोहोचवणे."
  },
  {
     id:"P",
    name: "पूजा देशमुख",
    profession: "महिला सक्षमीकरण अधिकारी",
    work: "महिलांना मार्गदर्शन करून त्यांचा सहभाग वाढवणे."
  },
  {
     id:"V",
    name: "विकास शिंदे",
    profession: "शेती सल्लागार",
    work: "शेतकऱ्यांना योग्य माहिती व आधुनिक पद्धतींबद्दल सल्ला देणे."
  },
  {
     id:"GVP",
    name: "ग्राम विकास परिषद",
    profession: "मार्गदर्शक संस्था",
    work: "प्रकल्पाला योग्य दिशा देणे व कामात शिस्त आणि पारदर्शकता राखणे."
  }
];

const TeamMembers = () => {
  return (
    <section className="bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-green-800">
            लोकांसाठी काम करणारी टीम
          </h2>
          <p className="text-gray-600 mt-2">
            ज्यांच्या मेहनतीमुळे Village Connect यशस्वी होत आहे
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition"
            >
              {/* Image placeholder (future ready) */}
              <div className="w-20 h-20 text-4xl rounded-full bg-green-100 mx-auto mb-4 flex items-center justify-center text-green-700 font-semibold">
                
                {member.id}
              </div>

              <h3 className="text-lg font-semibold text-gray-800 text-center">
                {member.name}
              </h3>

              <p className="text-sm text-green-700 font-medium text-center mb-2">
                {member.profession}
              </p>

              <p className="text-gray-600 text-sm leading-relaxed text-center">
                {member.work}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TeamMembers;