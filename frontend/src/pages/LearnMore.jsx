import React, { useState } from "react";
import { FaMapMarkedAlt, FaLightbulb, FaUniversity, FaQuestionCircle } from "react-icons/fa";
import { MdExpandMore, MdExpandLess } from "react-icons/md";

export default function LearnMore() {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "Is UniWay free to use?",
      answer: "Yes, UniWay is completely free for students, faculty, and visitors.",
    },
    {
      question: "Can I use UniWay offline?",
      answer: "Currently, UniWay requires an internet connection to load maps and directions.",
    },
    {
      question: "How accurate is the map?",
      answer:
        "The map is regularly updated for maximum accuracy, but minor changes on campus may take time to reflect.",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-6">
        {/* Page Title */}
        <h1 className="text-4xl font-bold text-center text-[#d3632d] mb-12">
          Learn More About UniWay
        </h1>

        {/* About Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
            <FaUniversity className="text-[#d3632d] text-4xl mb-4" />
            <h2 className="text-xl font-semibold mb-3">About UniWay</h2>
            <p className="text-gray-600">
              Remember that feeling of walking through the gates of university… and realising you have no idea of the right destination? You’re lost and clock’s ticking<br/>
UniWay erases that feeling forever. You’ll know exactly where to go. Every. Single. Time
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
            <FaMapMarkedAlt className="text-[#d3632d] text-4xl mb-4" />
            <h2 className="text-xl font-semibold mb-3">How It Works</h2>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>⁠Open UniWay on your phone or laptop.</li>
              <li>⁠Tap your location.</li>
              <li>See your fastest route appear on the interactive map.</li>
              <li>Follow the walking directions to your location.</li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
            <FaLightbulb className="text-[#d3632d] text-4xl mb-4" />
            <h2 className="text-xl font-semibold mb-3">Campus Highlights</h2>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>📚 Central Library – Find your quiet corner and own your study time.</li>
              <li>🏟 Sports Complex – Never miss a game, practice, or workout again.</li>
              <li>🍽 Student Cafeteria – Go straight to your favorite meal, even if you’re short on time.</li>
              <li>💡 Innovation Lab – Hit the hub for big ideas without wasting a second.</li>
            </ul>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center mb-4">
            <FaQuestionCircle className="text-[#d3632d] text-3xl mr-2" />
            <h2 className="text-2xl font-semibold">FAQs</h2>
          </div>

          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border-b border-gray-200 py-3 cursor-pointer"
              onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
            >
              <div className="flex justify-between items-center">
                <h3 className="font-medium text-gray-800">{faq.question}</h3>
                {openFAQ === idx ? (
                  <MdExpandLess className="text-[#d3632d] text-2xl" />
                ) : (
                  <MdExpandMore className="text-[#d3632d] text-2xl" />
                )}
              </div>
              {openFAQ === idx && (
                <p className="mt-2 text-gray-600">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
