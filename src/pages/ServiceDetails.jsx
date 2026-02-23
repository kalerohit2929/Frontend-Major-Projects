import React, { useEffect, useState } from "react";

const ServiceDetails = () => {
  const [schemeData, setSchemeData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        const res = await fetch("/schemes.json"); // Public folder JSON
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        setSchemeData(data);

        // Save data to localStorage for offline fallback
        localStorage.setItem("schemeData", JSON.stringify(data));
      } catch (err) {
        console.error("Error fetching JSON:", err);

        // Offline fallback
        const cachedData = localStorage.getItem("schemeData");
        if (cachedData) setSchemeData(JSON.parse(cachedData));
      } finally {
        setLoading(false);
      }
    };

    fetchSchemes();
  }, []);

  if (loading)
    return <div className="p-4 text-center text-gray-700 text-lg">लोड करत आहे...</div>;

  if (!schemeData)
    return <div className="p-4 text-center text-red-600 text-lg">डेटा उपलब्ध नाही</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-green-800">
        शासकीय योजना – ग्रामीण माहिती
      </h1>

      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table className="min-w-full border-collapse">
          <thead className="bg-green-600 text-white">
            <tr>
              {schemeData.fields.map((field) => (
                <th
                  key={field.id}
                  className="px-6 py-3 text-left font-medium tracking-wider"
                >
                  {field.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {schemeData.data.map((row, i) => (
              <tr
                key={i}
                className={`${
                  i % 2 === 0 ? "bg-green-50" : "bg-white"
                } hover:bg-green-100 transition-colors duration-200`}
              >
                {row.map((cell, j) => (
                  <td key={j} className="px-6 py-4 text-gray-800">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-center text-gray-500 mt-6 text-sm">
        सर्व माहिती फक्त संदर्भासाठी – युनिक डेमो डेटा
      </p>
    </div>
  );
};

export default ServiceDetails;
