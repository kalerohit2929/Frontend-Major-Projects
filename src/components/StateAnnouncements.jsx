import React, { useState } from "react";
import { stateAnnouncements } from "../data/stateAnnouncements";

export default function StateAnnouncements() {
  const [filter, setFilter] = useState("");

  const filteredData = stateAnnouncements.filter((item) =>
    filter === "" ? true : item.type === filter
  );

  const typeColors = {
    योजना: "bg-green-100 text-green-800",
    अलर्ट: "bg-red-100 text-red-800",
    सूचना: "bg-yellow-100 text-yellow-800",
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-green-700 text-center mb-6">
          महाराष्ट्रातील सूचना / अलर्ट
        </h2>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {["", "योजना", "अलर्ट", "सूचना"].map((type, idx) => (
            <button
              key={idx}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-full border font-medium transition-all duration-200 hover:scale-105 ${
                filter === type
                  ? "bg-green-700 text-white border-green-700"
                  : "border-green-700 text-green-700"
              }`}
            >
              {type === "" ? "सर्व" : type}
            </button>
          ))}
        </div>

        {/* Announcements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredData.length > 0 ? (
            filteredData.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-5 flex flex-col justify-between"
              >
                {/* Badge */}
                <span
                  className={`inline-block px-3 py-1 mb-3 rounded-full text-sm font-semibold ${typeColors[item.type]}`}
                >
                  {item.type}
                </span>

                {/* Title & Content */}
                <h3 className="font-semibold text-gray-800 text-lg mb-2">{item.title}</h3>
                <p className="text-gray-700 mb-4">{item.content}</p>

                {/* Footer: Department & Date */}
                <div className="text-sm text-gray-500 mt-auto flex justify-between">
                  <span>{item.department}</span>
                  <span>{item.date}</span>
                </div>
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              कोणतीही सूचना उपलब्ध नाही.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
