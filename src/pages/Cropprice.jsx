import React, { useEffect, useState } from "react";

const cities = [
  { label: "पुणे (Pune)", value: "pune" },
  { label: "मुंबई (Mumbai)", value: "mumbai" },
  { label: "जळगाव", value: "jalgaon" },
  { label: "अमरावती", value: "amravati" },
  { label: "कोल्हापूर", value: "kolhapur" },
  { label: "सातारा", value: "satara" },
  { label: "नागपूर", value: "nagpur" },
  { label: "नाशिक (Nashik)", value: "nashik" }
];

const Cropprice = () => {
  const [city, setCity] = useState("pune"); // ✅ default city
  const [cropPrices, setCropPrices] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCropPrices = async () => {
      setLoading(true);

      try {
        const res = await fetch(`/crop-prices-${city}.json`);
        if (!res.ok) throw new Error("Fetch failed");

        const data = await res.json();
        setCropPrices(data);

        // ✅ cache city-wise data
        localStorage.setItem(
          `cropPrices-${city}`,
          JSON.stringify(data)
        );
      } catch (err) {
        console.error("Error:", err);

        // 🔁 offline fallback (city-wise)
        const cached = localStorage.getItem(`cropPrices-${city}`);
        if (cached) {
          setCropPrices(JSON.parse(cached));
        } else {
          setCropPrices(null);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCropPrices();
  }, [city]); // 🔁 refetch on city change

  if (loading) {
    return (
      <div className="p-4 text-center text-gray-700 text-lg">
        लोड करत आहे...
      </div>
    );
  }

  if (!cropPrices) {
    return (
      <div className="p-4 text-center text-red-600 text-lg">
        या शहरासाठी डेटा उपलब्ध नाही
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-green-50 p-6">
      {/* Header + City Selector */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-green-800">
          स्थानिक पिक किंमती – {city.toUpperCase()} APMC
        </h1>

        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="px-4 py-2 border rounded-lg shadow focus:ring-2 focus:ring-green-500"
        >
          {cities.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table className="min-w-full border-collapse">
          <thead className="bg-green-600 text-white">
            <tr>
              {cropPrices.fields.map((field) => (
                <th
                  key={field.id}
                  className="px-6 py-3 text-left font-medium"
                >
                  {field.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {cropPrices.data.map((row, i) => (
              <tr
                key={i}
                className={`${i % 2 === 0 ? "bg-green-100" : "bg-white"
                  } hover:bg-green-200`}
              >
                {row.map((cell, j) => (
                  <td
                    key={j}
                    className={`px-6 py-4 ${j >= 2 && j <= 4
                        ? cell > 5000
                          ? "text-red-600 font-semibold"
                          : "text-green-700 font-semibold"
                        : "text-gray-800"
                      }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-center text-gray-500 mt-6 text-sm">
        सर्व माहिती फक्त संदर्भासाठी आहे
      </p>
    </div>
  );
};

export default Cropprice;
