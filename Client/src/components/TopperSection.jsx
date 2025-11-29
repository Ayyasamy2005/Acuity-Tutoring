// components/TopperSection.jsx
import React from "react";

const toppers = [
  {
    name: "Aarav Sharma",
    class: "10th",
    year: 2024,
    percentage: "98.4%",
    image: "https://tse3.mm.bing.net/th?id=OIP.GBiQpqlzUs9OyR800kIR5QHaEK&pid=Api&P=0&h=180", // replace with actual image URLs
  },
  {
    name: "Meera Iyer",
    class: "12th",
    year: 2024,
    percentage: "97.8%",
    image: "https://shabiba.eu-central-1.linodeobjects.com/2020/08/9/1140642.PNG",
  },
  {
    name: "Rohan Verma",
    class: "10th",
    year: 2023,
    percentage: "96.5%",
    image: "https://tse2.mm.bing.net/th?id=OIP.1QiyubLJ0-stdQiaCXR-FAHaI4&pid=Api&P=0&h=180",
  },
  {
    name: "Saanvi Desai",
    class: "11th",
    year: 2024,
    percentage: "95.2%",
    image: "https://tse3.mm.bing.net/th?id=OIP._Icfol5POaGsQb0GpPKg0QAAAA&pid=Api&P=0&h=180",
  },
  {
    name: "Ishaan Kumar",
    class: "12th",
    year: 2024,
    percentage: "94.7%",
    image: "https://www.omegaschools.org/wp-content/uploads/2020/01/Siddharth-Shyamsundar-1.jpg",
  },
  {
    name: "Ananya Gupta",
    class: "6th",
    year: 2023,
    percentage: "93.9%",
    image: "https://images.indianexpress.com/2020/10/Kanishka.jpeg",
  },
];

const TopperSection = () => {
  return (
    <div className="bg-gray-50 py-16 px-4 sm:px-10 lg:px-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-600 mb-12">
        🎓 Our Toppers
      </h2>
      <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {toppers.map((topper, index) => (
          <div
            key={index}
            className="bg-white shadow-xl rounded-2xl overflow-hidden text-center p-6 hover:scale-105 transition-transform duration-300"
          >
            <img
              src={topper.image}
              alt={topper.name}
              className="w-32 h-32 object-cover rounded-full mx-auto mb-4"
            />
            <div className="mt-4">
              <h3 className="text-xl font-semibold text-gray-800">{topper.name}</h3>
              <p className="text-gray-600">Class: {topper.class}</p>
              <p className="text-gray-600">Year: {topper.year}</p>
              <p className="text-blue-500 text-lg font-bold mt-2">{topper.percentage}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopperSection;
