import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 py-12 px-6 text-[15px] md:text-base">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* About Section */}
        <div>
          <h3 className="font-bold text-white text-lg mb-4">Acuity Tutoring Hub</h3>
          <p>
            Empowering students to achieve academic excellence through personalized learning and expert guidance.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-white text-lg mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><a href="/about" className="hover:text-white">About Us</a></li>
            <li><a href="/Courses" className="hover:text-white">Courses</a></li>
            <li><a href="/Contact" className="hover:text-white">Contact</a></li>
            <li><a href="/Plans" className="hover:text-white">Plans</a></li>
          </ul>
        </div>

        {/* Courses */}
        <div>
          <h3 className="font-bold text-white text-lg mb-4">Courses</h3>
          <ul className="space-y-2">
            <li>CBSE (1st-12th)</li>
            <li>Matriculation (1st-12th)</li>
            <li>ICSE (1st-12th)</li>
            <li>IIT Coaching</li>
            <li>Summer Camp Classes</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-bold text-white text-lg mb-4">Contact Info</h3>
          <p className="flex items-start gap-2">
            <MapPin className="w-4 mt-1" /> Acuity Tutoring Hub, Erode, Tamil Nadu
          </p>
          <p className="flex items-center gap-2 mt-2">
            <Phone className="w-4" /> +91 98427 43538
          </p>
          <p className="flex items-center gap-2 mt-2">
            <Mail className="w-4" /> acuitytutoringhub@gmail.com
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
