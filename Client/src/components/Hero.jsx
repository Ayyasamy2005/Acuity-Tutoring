import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Award, User, BookOpen, Globe } from "lucide-react";
import CountUp from "react-countup";
import bgimg2 from "../assets/bgimg2.png"; 

const Hero = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (searchTerm.trim()) {
      navigate(`/courses?query=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  return (
    <div
      className="relative bg-cover bg-center min-h-screen flex items-center justify-center"
      style={{
        backgroundImage: `url(${bgimg2})`,
      }}
    >
      {/* 🔹 Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60 backdrop-blur-md" />

      {/* 🔹 Main Content */}
      <div className="relative z-10 max-w-6xl w-full px-6 md:px-10 text-white text-center space-y-10 py-20">
        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-xl">
          Welcome to <span className="text-blue-400">Acuity Tutoring Hub</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto drop-shadow-sm">
          Personalized, in-person tuition for all school levels and boards – CBSE, ICSE, State Board, and more. We help learners thrive in academics and beyond!
        </p>

        {/* 🔍 Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-center bg-white/80 backdrop-blur-sm rounded-full shadow-lg overflow-hidden max-w-2xl mx-auto border border-white/30">
          <input
            type="text"
            placeholder="Search for courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="flex-1 px-5 py-3 text-gray-800 outline-none w-full"
          />
          <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 flex items-center gap-2 font-semibold"
          >
            <Search className="w-5 h-5" />
            Search
          </button>
        </div>

        {/* 🔢 Stats */}
        <div className="flex flex-wrap justify-center gap-10 pt-6">
          {[
            { icon: <User />, value: 450, label: "Active Students", color: "bg-blue-500" },
            { icon: <Award />, value: 70, label: "Certified Learners", color: "bg-yellow-500" },
            { icon: <BookOpen />, value: 40, label: "Subjects Covered", color: "bg-green-500" },
            { icon: <Globe />, value: 25, label: "Expert Tutors", color: "bg-purple-500" },
          ].map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2">
              <div className={`${stat.color} p-3 rounded-full`}>
                {React.cloneElement(stat.icon, { className: "text-white w-6 h-6" })}
              </div>
              <h2 className="text-2xl font-bold">
                <CountUp end={stat.value} />+
              </h2>
              <p className="text-sm text-gray-300">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* 🔹 Call to Action */}
        <div className="pt-8">
          <a
            href="/courses"
            className="inline-block bg-white text-blue-600 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-blue-100 transition"
          >
            Explore Our Programs
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
