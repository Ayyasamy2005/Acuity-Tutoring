import React from 'react';

const courses = [
  {
    title: 'CBSE Curriculum (Grade 1-5)',
    description:
      'Primary level education covering all CBSE subjects with focus on building strong fundamentals.',
    image: '/images/cbse1.jpg',
    subjects: ['English', 'Mathematics', 'EVS', 'Hindi', 'General Knowledge'],
    //fee: '₹12,000 / year',
  },
  {
    title: 'CBSE Curriculum (Grade 6–8)',
    description:
      'Middle school education covering all CBSE subjects with focus on concept building and analytical thinking.',
    image: '/images/cbse2.jpg',
    subjects: ['English', 'Mathematics', 'Science', 'Social Science', 'Hindi/Regional Language'],
    //fee: '₹15,000 / year',
  },
  {
    title: 'CBSE Curriculum (Grade 9–10)',
    description:
      'Comprehensive preparation for CBSE board exams with focus on exam patterns and scoring techniques.',
    image: '/images/cbse3.png',
    subjects: ['English', 'Mathematics', 'Science', 'Social Science', 'Optional Subject'],
    //fee: '₹18,000 / year',
  },
  {
    title: 'CBSE Curriculum (Grade 11–12)',
    description:
      'Specialized coaching for higher secondary CBSE with streams including Science, Commerce, and Humanities.',
    image: '/images/cbse4.jpg',
    subjects: ['English', 'Physics', 'Chemistry', 'Mathematics', 'Biology', 'Computer Science', 'Economics'],
    //fee: '₹22,000 / year',
  },
  {
    title: 'Matriculation Curriculum',
    description:
      'Complete coverage of Tamil Nadu State Board syllabus for all grades with focus on state exam patterns.',
    image: '/images/matric.jpg',
    subjects: ['Tamil', 'English', 'Mathematics', 'Science', 'Social Science'],
    //fee: '₹13,000 / year',
  },
  {
    title: 'ICSE Curriculum',
    description:
      'Comprehensive coaching for ICSE board covering all subjects with additional focus on language and practical skills.',
    image: '/images/icse.jpg',
    subjects: ['English', 'Second Language', 'Mathematics', 'Science', 'History & Civics', 'Geography'],
    //fee: '₹19,000 / year',
  },
  {
    title: 'JEE Preparation (Classes 11–12)',
    description:
      'Intensive coaching for JEE Main and Advanced with expert faculty, practice tests, and conceptual mastery.',
    image: '/images/jee.jpg',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Mock Tests', 'Doubt Solving Sessions'],
    //fee: '₹35,000 / year',
  },
  {
    title: 'NEET Preparation (Classes 11–12)',
    description:
      'Focused coaching for NEET with in-depth coverage of Biology, Physics, and Chemistry along with regular tests and guidance.',
    image: '/images/neet.jpeg',
    subjects: ['Biology', 'Physics', 'Chemistry', 'Practice Tests', 'Revision Modules'],
    //fee: '₹36,000 / year',
  },
];

const Courses = () => {
  return (
    
    <div className="flex justify-center items-center min-h-screen bg-blue-100">
    <div className="bg-blue py-12 px-4 md:px-16">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-10 pt-10">Courses</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course, index) => (
          <div
            key={index}
            className="bg-gray-50 shadow-md rounded-lg border overflow-hidden flex flex-col justify-between h-full"
          >
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6 flex flex-col justify-between flex-grow">
              <div>
                <h2 className="text-lg font-semibold text-gray-800 mb-1">
                  {course.title}
                </h2>
                <p className="text-sm text-gray-600 mb-4">
                  {course.description}
                </p>
                <h3 className="font-semibold text-gray-800 text-sm mb-1">
                  Subjects Covered:
                </h3>
                <ul className="list-disc list-inside text-sm text-gray-700 mb-4">
                  {course.subjects.map((subject, i) => (
                    <li key={i}>{subject}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto">
                <div className="text-blue-700 font-semibold text-sm">
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
    
  );
};

export default Courses;
