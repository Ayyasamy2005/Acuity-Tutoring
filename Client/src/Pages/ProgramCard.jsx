import React from "react";

const ProgramCard = ({ program }) => {
  if (!program) return null;

  const { title, description, image, schedule, ageGroup } = program;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <img src={image} alt={title} className="w-full h-40 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <p className="text-gray-600">{description}</p>
        <p className="text-sm text-gray-700 mt-2">
          <strong>Schedule:</strong> {schedule}<br />
          <strong>Age Group:</strong> {ageGroup}
        </p>
      </div>
    </div>
  );
};

export default ProgramCard;
