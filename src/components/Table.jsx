import React from 'react'
import { useState } from "react"

const Table = () => {
    const farmerSchemes = [
        { id: 1, name: "नमो शेतकरी महासन्मान निधी योजना", info: "ही योजना शेतकऱ्यांना आर्थिक सहाय्य प्रदान करण्यासाठी आहे..." },
        { id: 2, name: "नानाजी देशमुख कृषी संजीवनी योजना", info: "ही योजना शेतकऱ्यांच्या कृषी उत्पादन सुधारण्यासाठी तयार केली गेली आहे..." },
        { id: 3, name: "महात्मा फुले कर्ज माफी योजना", info: "या योजनेत शेतकऱ्यांचे कर्ज माफ केले जाते..." },
        { id: 4, name: "प्रधानमंत्री सौर पॅनेल योजना", info: "शेतकऱ्यांना सौर पॅनेल लावण्यासाठी मदत आणि सबसिडी प्रदान केली जाते..." },
    ];

    // Women Schemes
    const womenSchemes = [
        { id: 1, name: "सखी महिला उद्यम योजना", info: "महिलांना स्वावलंबी बनवण्यासाठी आर्थिक सहाय्य आणि प्रशिक्षण." },
        { id: 2, name: "प्रधानमंत्री महिला सक्षमीकरण योजना", info: "महिलांच्या शैक्षणिक आणि आर्थिक विकासासाठी योजना." },
        { id: 3, name: "महिला स्वरोजगार योजना", info: "महिलांसाठी छोटे उद्योग सुरू करण्यासाठी सहाय्य." },
        { id: 4, name: "बालिका शिक्षा प्रोत्साहन योजना", info: "बालिकांना शिक्षण पूर्ण करण्यासाठी अनुदान आणि मदत." },
    ]
    const [activeFarmer, setActiveFarmer] = useState(null);  // ✅ correct
    const [activeWomen, setActiveWomen] = useState(null);

    const toggleScheme = (id) => {
        if (activeScheme === id) {
            setActiveScheme(null);
        } else {
            setActiveScheme(id);
        }
    };
    return (
        <div className="px-6 py-12 bg-gray-50 min-h-screen">
            <h1 className="text-3xl font-bold text-center mb-10">
                प्रमुख योजना
            </h1>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Farmer Schemes */}
                <div className="w-full lg:w-1/2 bg-white rounded-xl shadow-lg p-6">
                    <h2 className="text-xl font-bold mb-4 text-green-700 text-center">
                        शेतकरी योजना
                    </h2>
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b">
                                <th className="py-2 px-4">योजना नाव</th>
                                <th className="py-2 px-4 text-center">अधिक माहिती</th>
                            </tr>
                        </thead>
                        <tbody>
                            {farmerSchemes.map((scheme) => (
                                <tr key={scheme.id} className="border-b hover:bg-gray-50">
                                    <td className="py-3 px-4">{scheme.name}</td>
                                    <td className="py-3 px-4 text-center">
                                        <button
                                            onClick={() => setActiveFarmer(activeFarmer === scheme.id ? null : scheme.id)}
                                            className="px-3 py-1 bg-green-600 text-white rounded-full hover:bg-green-700 transition"
                                        >
                                            {activeFarmer === scheme.id ? "लपवा" : "पाहा"}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {activeFarmer && (
                        <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
                            <p>{farmerSchemes.find((s) => s.id === activeFarmer)?.info}</p>
                        </div>
                    )}
                </div>

                {/* Women Schemes */}
                <div className="w-full lg:w-1/2 bg-white rounded-xl shadow-lg p-6">
                    <h2 className="text-xl font-bold mb-4 text-pink-600 text-center">
                        महिला योजना
                    </h2>
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b">
                                <th className="py-2 px-4">योजना नाव</th>
                                <th className="py-2 px-4 text-center">अधिक माहिती</th>
                            </tr>
                        </thead>
                        <tbody>
                            {womenSchemes.map((scheme) => (
                                <tr key={scheme.id} className="border-b hover:bg-gray-50">
                                    <td className="py-3 px-4">{scheme.name}</td>
                                    <td className="py-3 px-4 text-center">
                                        <button
                                            onClick={() => setActiveWomen(activeWomen === scheme.id ? null : scheme.id)}
                                            className="px-3 py-1 bg-pink-600 text-white rounded-full hover:bg-pink-700 transition"
                                        >
                                            {activeWomen === scheme.id ? "लपवा" : "पाहा"}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {activeWomen && (
                        <div className="mt-4 p-4 bg-pink-50 rounded-lg border border-pink-200">
                            <p>{womenSchemes.find((s) => s.id === activeWomen)?.info}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Table
