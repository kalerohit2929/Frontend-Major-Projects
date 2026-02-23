import React from 'react'
import { Link } from 'react-router-dom'


const About = () => {
    return (
        <section
            style={{ backgroundImage: "url('/P3.jpg')" }}
            className="relative w-full min-h-screen bg-cover bg-center flex items-center"
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/60"></div>

            {/* Content Container */}
            <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-white">

                <div className="md:w-3/4 lg:w-2/3">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                        Village Connect
                    </h2>

                    <p className="text-base md:text-lg lg:text-xl leading-relaxed mb-8 text-gray-200">
                        हे अ‍ॅप शेतकऱ्यांसाठी तयार केलेले एक सर्वसमावेशक डिजिटल व्यासपीठ आहे, जे त्यांच्या दैनंदिन शेतीच्या गरजा सोप्या आणि प्रभावी पद्धतीने पूर्ण करण्यास मदत करते. या अ‍ॅपच्या माध्यमातून शेतकरी आपल्या परिसरातील खत व बियाणे दुकाने, कृषी सेवा केंद्रे, शेती तज्ज्ञ आणि शेतीसाठी लागणारी उपकरणे सहज शोधू शकतात. पिकांबाबत कोणतीही शंका असल्यास तज्ज्ञांचा सल्ला घेता येतो. तसेच थेट खरेदी-विक्री, हवामान अंदाज आणि शासकीय योजनांची माहितीही उपलब्ध असते. इंटरनेट नसतानाही काही महत्त्वाची माहिती ऑफलाइन पाहता येते.
                    </p>
                    <Link to='/'>
                        <button className="bg-green-700 hover:bg-green-600 px-8 py-3 rounded-lg text-lg transition duration-300">
                            मुख्य पानावर जा
                        </button>

                    </Link>
                </div>

            </div>
        </section>
    )
}

export default About
