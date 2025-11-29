import React from 'react';

const About = () => {
  return (
    
    <div className="flex justify-center items-center min-h-screen bg-blue-100">
    <div className="max-w-4xl mx-auto px-4 py-8 pt-24">
      {/* Heading */}
      <h1 className="text-3xl font-bold mb-6 text-center">About Acuity Tutoring</h1>

      {/* About Acuity */}
      <h2 className="text-2xl font-bold mb-4 text-blue-900">About Acuity</h2>
      <p className="text-lg mb-6">
        At Acuity, we believe that no two learners are the same. That’s why we take the time to observe, understand, and adapt our teaching methods to suit each student’s individual needs. Our approach blends academic support with personal guidance, building confidence, clarity, and strong foundational skills.
      </p>

      {/* Why Acuity */}
      <h2 className="text-2xl font-bold mb-4 text-blue-900">Why Acuity?</h2>
      <ul className="list-disc list-inside text-lg mb-6 space-y-2">
        <li><strong>Tailored Learning:</strong> Customized plans based on each student's learning style and pace.</li>
        <li><strong>Holistic Support:</strong> Focus on confidence, communication, and critical thinking.</li>
        <li><strong>Trusted & Registered:</strong> MSME-certified, with structured, ethical, and professional practices.</li>
        <li><strong>Our Motto:</strong> “Accuracy in the Vision of Knowledge” – a vision for clear, empowering guidance.</li>
      </ul>

      {/* Acuity Connect */}
      <h2 className="text-2xl font-bold mb-4 text-blue-900">Acuity Connect</h2>
      <p className="text-lg mb-4">
        Acuity Tutoring has officially partnered with <strong>Shanruck Technologies</strong> for <strong>Summer Camp 2025</strong>, bringing students an incredible opportunity to dive into the world of Technology.
      </p>
      <p className="text-lg mb-4">
        This partnership is designed to introduce young minds to the future of technology through hands-on learning in areas like programming, web development, and tech concepts.
      </p>
      <p className="text-lg font-semibold mb-2">Courses offered in summer camp:</p>
      <ul className="list-disc list-inside text-lg mb-4 space-y-1">
        <li>Computer Fundamentals</li>
        <li>Programming Languages: C, C++, Python, Java</li>
        <li>Web Development</li>
        <li>Artificial Intelligence</li>
      </ul>
      <p className="text-lg mb-2"><strong>Duration:</strong> 8 weeks</p>
      <p className="text-lg mb-6"><strong>Fee:</strong> ₹2500/-</p>

      {/* Original Introduction */}
      <p className="text-lg mb-4">
        <strong>Acuity Tutoring</strong>, an MSME-registered tuition center established in 2022, is dedicated to offering personalized education that truly understands and responds to the needs of each student.
      </p>

      {/* Image 1 */}
      <div className="mb-6 flex justify-center">
        <img
          src="/images/classroom1.jpg"
          alt="Interactive classroom"
          className="rounded-xl shadow-md w-full max-w-md object-cover h-72"
        />
      </div>

      <p className="text-lg mb-4">
        Rooted in our name <em>Acuity</em>, meaning accuracy, our motto <strong>“Accuracy in the Vision of Knowledge”</strong> 
        reflects our commitment to focused, effective learning.
      </p>

      <p className="text-lg mb-4">
        We keenly observe each student’s strengths, challenges, and learning style to deliver a customized approach that nurtures growth.
      </p>

      {/* Image 2 */}
      <div className="mb-6 flex justify-center">
        <img
          src="/images/activity1.jpg"
          alt="Students playing learning games"
          className="rounded-xl shadow-md w-full max-w-md object-cover h-72"
        />
      </div>

      <p className="text-lg mb-4">
        At Acuity, learning isn’t limited to textbooks. We conduct a variety of <strong>interactive activities, learning games, and group sessions</strong> 
        that help students absorb concepts in an engaging way. This not only boosts understanding, but also encourages teamwork, communication, and creative thinking.
      </p>

      {/* Image 3 */}
      <div className="mb-6 flex justify-center">
        <img
          src="/images/funlearning.jpg"
          alt="Fun-based learning in progress"
          className="rounded-xl shadow-md w-full max-w-md object-cover h-72"
        />
      </div>

      <p className="text-lg mb-4">
        Whether a student needs academic support, skill enhancement, or confidence building, we meet them where they are and guide them forward.
      </p>

      <p className="text-lg mb-6">
        With a supportive environment, Acuity stands as a trusted learning space for students aiming to reach their full potential.
      </p>

      {/* Karunya Faculty Section */}
<div id="karunya-info" className="bg-white rounded-xl shadow-md p-6 mb-12 flex flex-col md:flex-row items-center md:items-start gap-6">
  {/* Left: Image */}
  <img 
    src="/images/karunya.jpg"
    alt="Karunya"
    className="w-64 h-auto rounded-xl object-cover"
  />

  {/* Right: Text */}
  <div className="flex-1">
    <h2 className="text-2xl font-bold text-gray-800 mb-1">Karunya</h2>
    <h3 className="text-lg text-gray-600 mb-3">Founder & Head Faculty</h3>

    <p className="text-gray-700 mb-2">
  With deep subject knowledge and years of experience, Karunya has helped hundreds of students excel across different boards.
</p>
<p className="text-gray-700 mb-2">
  She simplifies tough topics, builds strong basics, and ensures each student gets personal attention — making learning clear and enjoyable.
</p>
<p className="text-gray-700 font-medium">Email: <a href="mailto:acuitytutionhub@gmail.com" className="text-blue-600 hover:underline">acuitytutionhub@gmail.com</a></p>

    
    <p className="text-gray-700 font-medium">Contact: <a href="mailto:acuitytutionhub@gmail.com" className="text-blue-600 hover:underline">+91 98427 43538</a></p>
  </div>
</div>

      {/* MSME Certificate Link */}
      <div className="text-center mt-4">
        <a 
          href="/documents/msme-certificate.pdf" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-blue-600 underline hover:text-blue-800"
        >
          View our Government-Approved MSME Certificate
        </a>
      </div>

      <p className="text-xl italic text-center mb-6 mt-6">
        Welcome to Acuity Tutoring Hub.
      </p>
    </div>
    </div>
  );
};

export default About;
