import React from 'react'
import teamMembers from '../data/teamMembers';

const People = () => {
     const grouped = teamMembers.reduce((acc, member) => {
    acc[member.department] = acc[member.department] || [];
    acc[member.department].push(member);
    return acc;
  }, {});

  return (
    <div>
    <div>
  <div className="px-6 py-10 bg-gray-50 min-h-screen">
    <h1 className="text-3xl font-bold text-center mb-8">
      आमचे प्रेरणास्थान
    </h1>

    {/* Team Members */}
    <div className="flex gap-6 overflow-x-auto">
      {teamMembers.map((person) => (
        <div
          key={person.id}
          className="min-w-[200px] bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-6 text-center"
        >
          <img
            src={person.image}
            alt={person.name}
            className="w-24 h-24 mx-auto rounded-full object-cover mb-4 border-4 border-green-200"
          />
          <h3 className="text-lg font-semibold">{person.name}</h3>
          <p className="text-gray-500 text-sm">{person.department}</p>
        </div>
      ))}
    </div>

    {/* Continuous Comments Section */}
    <div className="mt-16">
      <h2 className="text-2xl font-bold text-center mb-6 text-green-700">
        आमच्या टीमबद्दल अभिमान व्यक्त करणारे संदेश
      </h2>

      <div className="flex overflow-x-auto">
        {/* Testimonial Cards */}
        {[
          {
            text: "आपल्या मेहनतीमुळे आणि समर्पणामुळे आमचे काम यशस्वी झाले आहे. तुमच्या योगदानासाठी धन्यवाद!",
            author: "— प्रकल्प व्यवस्थापक",
          },
          {
            text: "तुमच्या मेहनतीमुळे आमच्या सेवा लोकांपर्यंत पोहोचल्या. आम्ही तुमचा खूप अभिमान करतो.",
            author: "— टीम लीड",
          },
          {
            text: "तुमच्या समर्पणाशिवाय हे शक्य झाले नसते. आमची टीम तुमच्यावर गर्व करते!",
            author: "— विभाग प्रमुख",
          },
          {
            text: "तुमची मेहनत आणि प्रयत्न हे आमच्या यशाचे मुख्य कारण आहेत!",
            author: "— सहकारी कर्मचारी",
          },
        ].map((comment, index) => (
          <div
            key={index}
            className="min-w-[300px] bg-white rounded-xl shadow-md p-6 mr-0 text-gray-700"
          >
            <p className="mb-4">{comment.text}</p>
            <p className="text-green-600 font-semibold text-right">
              {comment.author}
            </p>
          </div>
        ))}
      </div>
    </div>
  </div>
</div>

    
    </div>
  )
}

export default People
