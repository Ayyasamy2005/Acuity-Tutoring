import React from "react";
import ProgramCard from "./ProgramCard";

const programs = [
  {
    title: "Coding & Robotics",
    description: "Learn programming fundamentals and build simple robots",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80",
    schedule: "Monday & Wednesday, 10:00 AM - 12:00 PM",
    ageGroup: "8-14 years"
  },
  {
    title: "Classical Dance",
    description: "Introduction to various classical dance forms",
    image: "https://images.unsplash.com/photo-1472162072942-cd5147eb3902?ixlib=rb-4.0.3&auto=format&fit=crop&w=1769&q=80",
    schedule: "Tuesday & Thursday, 10:00 AM - 12:00 PM",
    ageGroup: "6-15 years"
  },
  {
    title: "Vocal Music",
    description: "Learn basics of singing and voice modulation",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80",
    schedule: "Monday & Wednesday, 2:00 PM - 4:00 PM",
    ageGroup: "7-16 years"
  },
  {
    title: "Art & Craft",
    description: "Explore creativity through painting and crafting",
    image: "https://images.unsplash.com/photo-1605627079912-97c3810a11a4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1772&q=80",
    schedule: "Tuesday & Thursday, 2:00 PM - 4:00 PM",
    ageGroup: "5-12 years"
  },
  {
    title: "Science Experiments",
    description: "Fun and educational hands-on science activities",
    image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80",
    schedule: "Friday, 10:00 AM - 1:00 PM",
    ageGroup: "8-14 years"
  },
  {
    title: "Creative Writing",
    description: "Develop storytelling and creative writing skills",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1773&q=80",
    schedule: "Friday, 2:00 PM - 5:00 PM",
    ageGroup: "9-15 years"
  }
];

const Plans = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-blue-100">
      <div className="max-w-6xl mx-auto px-4 py-20 pt-32">
        <h1 className="text-4xl font-bold text-center text-blue-800 mb-16">
          Our Special Programs & Camps
        </h1>

        {/* 🌞 Summer Camp Section */}
        <section className="mb-28 flex flex-col md:flex-row items-center gap-12">
          <img 
            src="/images/summercamp.jpg" 
            alt="Summer Camp Activities" 
            className="rounded-2xl shadow-lg w-full md:w-1/2 h-[350px] object-cover"
          />
          <div className="md:w-1/2">
            <div className="bg-white/20 backdrop-blur-md rounded-2xl shadow-lg p-6 space-y-5">
              <h2 className="text-3xl font-semibold text-blue-700">🌞 Summer Camp 2025</h2>
              <p className="text-lg text-black leading-relaxed">
                This summer, let your child explore beyond textbooks! Our camp offers an exciting mix of activities — 
                from hands-on science experiments and storytelling circles to creative art, music, games, and team-building sessions.
              </p>
              <p className="text-lg text-black leading-relaxed">
                With a focus on fun and creativity, the camp is perfect for building social skills, curiosity, and confidence in a safe and engaging environment.
              </p>
            </div>
          </div>
        </section>

        {/* ✨ Year-Round Programs Section */}
        <section className="mb-28 flex flex-col-reverse md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <div className="bg-white/20 backdrop-blur-md rounded-2xl shadow-lg p-6 space-y-5">
              <h2 className="text-3xl font-semibold text-blue-700">✨ Year-Round Programs</h2>
              <ul className="list-disc list-inside text-lg text-black space-y-2">
                <li>Weekend Skill Workshops (Abacus, Vedic Math, Handwriting)</li>
                <li>Exam Preparation Bootcamps (Board Exams for ICSE/CBSE/METRIC)</li>
                <li>Confidence Building & Public Speaking Sessions</li>
                <li>Interactive Learning Events with activity-based challenges</li>
              </ul>
              <p className="text-lg text-black leading-relaxed">
                Our year-round programs are designed to keep students engaged and prepared throughout the academic calendar.
              </p>
            </div>
          </div>

          <img 
            src="/images/workshop.jpg" 
            alt="Interactive Workshops" 
            className="rounded-2xl shadow-lg w-full md:w-1/2 h-[350px] object-cover"
          />
        </section>

        {/* 🌟 Programs Section */}
        <section className="mb-28">
          <h2 className="text-3xl font-semibold text-center text-blue-700 mb-8">Our Programs</h2>
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((program, index) => (
              <ProgramCard key={index} program={program} />
            ))}
          </div>
        </section>

        {/* 📞 Registration CTA */}
        <div className="text-center mt-20">
          <p className="text-xl font-medium text-black mb-6">
            Want to learn more from the head faculty directly?
          </p>
          <a 
            href="/about#karunya-info" 
            className="bg-blue-600 text-white px-8 py-3 rounded-full shadow hover:bg-blue-700 transition font-semibold"
          >
            Contact Karunya
          </a>
        </div>
      </div>
    </div>
  );
};

export default Plans;
