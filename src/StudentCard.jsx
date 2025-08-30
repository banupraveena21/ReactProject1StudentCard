import React from 'react';

const StudentCard = ({ name, age, course, isGraduated, skills, image }) => {
  return (
    <div className="max-w-xs mx-auto bg-white p-6 rounded-lg shadow-lg">
      <img src={image} alt={`${name}'s profile`} className="w-32 h-32 mx-auto rounded-full mb-4" />
      <h2 className="text-xl font-bold text-center">{name}</h2>
      <p className="text-center text-gray-600">Age: {age}</p>
      <p className="text-center text-gray-600">Course: {course}</p>

      {/* Conditional Rendering */}
      <p className={`text-center font-semibold ${isGraduated ? 'text-green-500' : 'text-red-500'}`}>
        {isGraduated ? 'Graduated' : '❌ Still Studying'}
      </p>

      <h3 className="text-center font-semibold mt-4">Skills:</h3>
      <ul className="list-disc pl-6">
        {skills.map((skill, index) => (
          <li key={index} className="text-gray-800">{skill}</li>
        ))}
      </ul>
    </div>
  );
};

export default StudentCard;
