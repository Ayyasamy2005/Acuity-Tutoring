import React from "react";
import { useSelector } from "react-redux";
import Hero from "@/components/Hero";
import TopperSection from "@/components/TopperSection"; // ✅ Import it

const Home = () => {
  const { course } = useSelector((store) => store.course);

  return (
    <div>
      <Hero />
      <TopperSection /> {/* ✅ Add this below Hero */}
      {/* Footer comes after this if you have one */}
    </div>
  );
};

export default Home;
