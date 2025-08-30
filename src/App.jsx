import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import StudentCard from './StudentCard';
import './index.css'

const StudentList = () => {
  const students = [
    {
      name: 'Alice Johnson',
      age: 22,
      course: 'Computer Science',
      isGraduated: true,
      skills: ['JavaScript', 'React', 'Node.js'],
      image: 'https://via.placeholder.com/150',
    },
    {
      name: 'Bob Smith',
      age: 20,
      course: 'Mechanical Engineering',
      isGraduated: false,
      skills: ['SolidWorks', 'CAD', 'MATLAB'],
      image: 'https://via.placeholder.com/150',
    },
    {
      name: 'Charlie Brown',
      age: 24,
      course: 'Data Science',
      isGraduated: true,
      skills: ['Python', 'Machine Learning', 'SQL'],
      image: 'https://via.placeholder.com/150',
    },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-6 p-6">
      {students.map((student, index) => (
        <StudentCard
          key={index}
          name={student.name}
          age={student.age}
          course={student.course}
          isGraduated={student.isGraduated}
          skills={student.skills}
          image={student.image}
        />
      ))}
    </div>
  );
};

export default StudentList;